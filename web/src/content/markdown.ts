import { unified } from "unified"
import remarkParse from "remark-parse"
import remarkGfm from "remark-gfm"
import remarkMath from "remark-math"
import remarkRehype from "remark-rehype"
import rehypeSlug from "rehype-slug"
import rehypeKatex from "rehype-katex"
import rehypeStringify from "rehype-stringify"
import { visit } from "unist-util-visit"
import { toString as hastToString } from "hast-util-to-string"
import type { Root as MdastRoot, Link as MdastLink } from "mdast"
import type { Root as HastRoot, Element as HastElement } from "hast"
import { linksCore } from "../lib/okf-core"
import type { OkfBundleIndex } from "../types/okf-core"
import { rehypeShikiHighlight } from "./shiki-highlight"
import type { TocEntry } from "./types"

export interface RenderedMarkdown {
  html: string
  toc: TocEntry[]
  unresolvedLinks: string[]
  /** Concept_Ids this page successfully links to, for backlink computation. */
  resolvedLinkIds: string[]
  /** Plain-text extraction of the rendered body, for the search index. */
  bodyText: string
}

const FENCE_LINE = /^\s*(```|~~~)/

function routeToConceptId(route: string): string {
  return route.replace(/^\//, "").split("#")[0]
}

function splitAnchor(target: string): [string, string] {
  const idx = target.indexOf("#")
  return idx >= 0 ? [target.slice(0, idx), target.slice(idx)] : [target, ""]
}

/** decodeURI, tolerating malformed `%` sequences that aren't real escapes. */
function safeDecodeURI(target: string): string {
  try {
    return decodeURI(target)
  } catch {
    return target
  }
}

interface LinkResolution {
  href: string
  resolvedConceptId: string | null
  ok: boolean
}

/**
 * Resolves one internal link target to either a Concept (via okf-core, same
 * algorithm as `npm run links:check`) or a known attachment. Decoding the
 * target first makes this idempotent: re-running it on an already-resolved,
 * already-percent-encoded href (e.g. a wikilink's own output re-visited by
 * the markdown-link resolver) still matches the original literal-space
 * Concept_Id instead of failing to re-resolve.
 */
function resolveInternalTarget(
  rawTarget: string,
  sourceId: string,
  bundleIndex: OkfBundleIndex,
  attachmentSet: Set<string>
): LinkResolution {
  const decoded = safeDecodeURI(rawTarget)
  const resolved = linksCore.normalizeLink(decoded, sourceId, bundleIndex)
  if (resolved != null) {
    return {
      href: encodeURI(resolved),
      resolvedConceptId: routeToConceptId(resolved),
      ok: true
    }
  }

  const [beforeAnchor, anchor] = splitAnchor(decoded)
  if (beforeAnchor.startsWith("/")) {
    const relPath = beforeAnchor.slice(1)
    if (attachmentSet.has(relPath.toLowerCase())) {
      return {
        href: encodeURI(beforeAnchor) + anchor,
        resolvedConceptId: null,
        ok: true
      }
    }
  }

  return { href: rawTarget, resolvedConceptId: null, ok: false }
}

/**
 * Converts `[[target|alias]]` wikilinks into ordinary resolved markdown links
 * before the body reaches remark-parse. Operates line-by-line, skipping lines
 * inside fenced code blocks (mirroring check-links.js's own stripCodeFences
 * precaution) so bracket sequences inside code samples, e.g. a regex like
 * `(\[[^\]]+\])?`, are never mistaken for a wikilink.
 */
function preprocessWikilinks(
  body: string,
  sourceId: string,
  bundleIndex: OkfBundleIndex,
  attachmentSet: Set<string>,
  unresolvedLinks: string[],
  resolvedLinkIds: string[]
): string {
  let inFence = false
  const lines = body.split(/\r?\n/).map(line => {
    if (FENCE_LINE.test(line)) {
      inFence = !inFence
      return line
    }
    if (inFence) return line

    return wrapSpacedLinkTargets(line).replace(
      linksCore.wikilinkRegex(),
      (_full: string, inner: string) => {
        const [rawTarget = "", rawAlias] = inner.split("|")
        const target = rawTarget.trim()
        const label = (rawAlias ?? rawTarget).trim()
        const resolution = resolveInternalTarget(
          target,
          sourceId,
          bundleIndex,
          attachmentSet
        )
        if (!resolution.ok) {
          unresolvedLinks.push(target)
          return `[${label}](#unresolved-link "Unresolved wikilink: ${target}")`
        }
        if (resolution.resolvedConceptId)
          resolvedLinkIds.push(resolution.resolvedConceptId)
        return `[${label}](${resolution.href})`
      }
    )
  })
  return lines.join("\n")
}

const SPACED_LINK_TARGET = /\]\(([^<>"'()]* [^<>"'()]*)\)/g

/**
 * Wraps link destinations containing literal spaces in angle brackets so
 * remark-parse accepts them (`[a](/b c)` is not a valid CommonMark link and
 * would render as raw text). The vault's authoring convention writes
 * bundle-relative targets with literal spaces (`/English/Grammar/Concepts/...
 * `), which okf-core resolves fine — this makes the render pipeline equally
 * tolerant. Destinations with quotes (a `"title"` part) or brackets are left
 * untouched.
 */
function wrapSpacedLinkTargets(line: string): string {
  return line.replace(SPACED_LINK_TARGET, "](<$1>)")
}

function remarkResolveInternalLinks(
  sourceId: string,
  bundleIndex: OkfBundleIndex,
  attachmentSet: Set<string>,
  unresolvedLinks: string[],
  resolvedLinkIds: string[]
) {
  return (tree: MdastRoot) => {
    visit(tree, "link", (node: MdastLink) => {
      if (!linksCore.isInternalMarkdownTarget(node.url)) return
      const resolution = resolveInternalTarget(
        node.url,
        sourceId,
        bundleIndex,
        attachmentSet
      )
      if (!resolution.ok) {
        unresolvedLinks.push(node.url)
        return
      }
      if (resolution.resolvedConceptId)
        resolvedLinkIds.push(resolution.resolvedConceptId)
      node.url = resolution.href
    })
  }
}

/**
 * Drops a leading top-level `# Heading` from the body: the page shell
 * (Layout) already renders the frontmatter title as the page's one H1, so an
 * identical/near-identical leading heading in the body would just duplicate
 * it (the repo's Concept convention is `# <Title>` as the body's first line).
 */
function remarkStripLeadingH1() {
  return (tree: MdastRoot) => {
    const first = tree.children[0]
    if (first && first.type === "heading" && first.depth === 1) {
      tree.children.shift()
    }
  }
}

function normalizeHeadingText(text: string): string {
  return text.replace(/\s+/g, " ").trim()
}

function truncateTocText(text: string, maxLength: number): string {
  const normalized = normalizeHeadingText(text)
  if (normalized.length <= maxLength) return normalized
  const cut = normalized.slice(0, maxLength - 1)
  const lastSpace = cut.lastIndexOf(" ")
  const base = lastSpace > maxLength * 0.5 ? cut.slice(0, lastSpace) : cut
  return base.trimEnd() + "…"
}

function collectElementIds(tree: HastRoot): Set<string> {
  const ids = new Set<string>()
  visit(tree, "element", (node: HastElement) => {
    const id = node.properties?.id
    if (typeof id === "string" && id !== "") ids.add(id)
  })
  return ids
}

interface FallbackIdState {
  ids: Set<string>
  next: number
}

function assignFallbackId(node: HastElement, state: FallbackIdState): string {
  let id = ""
  do {
    state.next++
    id = `toc-section-${state.next}`
  } while (state.ids.has(id))
  state.ids.add(id)
  node.properties = { ...(node.properties ?? {}), id }
  return id
}

function leadingStrongText(node: HastElement): string | null {
  for (const child of node.children) {
    if (child.type === "text") {
      if (child.value.trim() === "") continue
      return null
    }
    if (child.type !== "element") continue
    if (child.tagName !== "strong" && child.tagName !== "b") return null
    const text = normalizeHeadingText(hastToString(child))
    if (text.length < 2 || text.length > 140) return null
    if (text.endsWith(":")) return null
    return text
  }
  return null
}

function isMetadataLine(text: string): boolean {
  return (
    /^[^.!?]{1,40},\s*\d{1,2}\/\d{1,2}\/\d{4}\./.test(text) ||
    /^Chủ đề:/i.test(text)
  )
}

function looksLikeStandaloneHeading(text: string): boolean {
  if (text.length < 4 || text.length > 90) return false
  if (/[.!?]$/.test(text)) return false
  if (/[,;:]$/.test(text)) return false
  const letters = text.replace(/[^\p{L}]/gu, "")
  if (letters.length < 3) return false
  return true
}

function isUppercaseHeading(text: string): boolean {
  if (text.length < 4 || text.length > 120) return false
  const letters = text.replace(/[^\p{L}]/gu, "")
  if (letters.length < 4) return false
  const upper = letters.replace(/[^\p{Ll}]/gu, "")
  return upper.length / letters.length >= 0.8
}

function firstSentence(text: string): string {
  const match = /^(.{1,160}?[.!?…])(?:\s|$)/u.exec(text)
  return match ? match[1] : text
}

/**
 * Notes often have no markdown `##` headings at all (prose posts with bold
 * lead lines, numbered lists, or plain paragraphs). When the heading scan
 * finds nothing, derive a readable outline from the rendered blocks and
 * attach stable ids to the chosen elements so the TOC links still scroll.
 */
function collectFallbackToc(tree: HastRoot, toc: TocEntry[]) {
  const blocks = tree.children.filter(
    (child): child is HastElement => child.type === "element"
  )
  const state: FallbackIdState = { ids: collectElementIds(tree), next: 0 }

  const boldEntries: { node: HastElement; text: string }[] = []
  for (const block of blocks) {
    if (block.tagName !== "p") continue
    const strong = leadingStrongText(block)
    if (strong)
      boldEntries.push({ node: block, text: truncateTocText(strong, 90) })
  }
  if (boldEntries.length > 0) {
    for (const entry of boldEntries) {
      toc.push({
        id: assignFallbackId(entry.node, state),
        text: entry.text,
        depth: 2
      })
    }
    return
  }

  const orderedEntries: { node: HastElement; text: string }[] = []
  visit(tree, "element", (node: HastElement) => {
    if (node.tagName !== "ol") return
    for (const item of node.children) {
      if (item.type !== "element" || item.tagName !== "li") continue
      const text = truncateTocText(hastToString(item), 90)
      if (text.length >= 2) orderedEntries.push({ node: item, text })
    }
  })
  if (orderedEntries.length > 0 && orderedEntries.length <= 60) {
    for (const entry of orderedEntries) {
      toc.push({
        id: assignFallbackId(entry.node, state),
        text: entry.text,
        depth: 2
      })
    }
    return
  }

  const paragraphs = blocks.filter(block => {
    if (block.tagName !== "p") return false
    const text = normalizeHeadingText(hastToString(block))
    return text.length >= 2 && !isMetadataLine(text)
  })

  const standalone = paragraphs.filter(block =>
    looksLikeStandaloneHeading(normalizeHeadingText(hastToString(block)))
  )
  const uppercase = paragraphs.filter(block =>
    isUppercaseHeading(normalizeHeadingText(hastToString(block)))
  )
  const headingLike =
    uppercase.length >= 2 ? uppercase : standalone.length >= 2 ? standalone : []

  const chosen =
    headingLike.length > 0 ? headingLike.slice(0, 20) : paragraphs.slice(0, 16)

  for (const block of chosen) {
    const raw = normalizeHeadingText(hastToString(block))
    const text = truncateTocText(
      headingLike.length > 0 ? raw : firstSentence(raw),
      76
    )
    if (text.length < 2) continue
    toc.push({
      id: assignFallbackId(block, state),
      text,
      depth: 2
    })
  }

  for (const block of blocks) {
    if (block.tagName === "ul") {
      const items = block.children.filter(
        child => child.type === "element" && child.tagName === "li"
      )
      if (items.length < 3) continue
      toc.push({
        id: assignFallbackId(block, state),
        text: "List",
        depth: 2
      })
      break
    }
    if (block.tagName === "table") {
      toc.push({
        id: assignFallbackId(block, state),
        text: "Table",
        depth: 2
      })
      break
    }
  }

  if (toc.length === 0) {
    toc.push({ id: "note-top", text: "Full note", depth: 2 })
  }
}

function rehypeCollectToc(toc: TocEntry[]) {
  return (tree: HastRoot) => {
    visit(tree, "element", (node: HastElement) => {
      const match = /^h([1-6])$/.exec(node.tagName)
      if (!match) return
      const id = node.properties?.id
      if (typeof id !== "string" || id === "") return
      toc.push({ id, text: hastToString(node), depth: Number(match[1]) })
    })
    if (toc.length === 0) collectFallbackToc(tree, toc)
  }
}

function rehypeCollectText(out: { text: string }) {
  return (tree: HastRoot) => {
    out.text = hastToString(tree).replace(/\s+/g, " ").trim()
  }
}

export async function renderMarkdown(
  body: string,
  sourceId: string,
  bundleIndex: OkfBundleIndex,
  attachmentSet: Set<string>
): Promise<RenderedMarkdown> {
  const unresolvedLinks: string[] = []
  const resolvedLinkIds: string[] = []
  const toc: TocEntry[] = []
  const textOut = { text: "" }

  const preprocessed = preprocessWikilinks(
    body,
    sourceId,
    bundleIndex,
    attachmentSet,
    unresolvedLinks,
    resolvedLinkIds
  )

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkStripLeadingH1)
    .use(
      remarkResolveInternalLinks,
      sourceId,
      bundleIndex,
      attachmentSet,
      unresolvedLinks,
      resolvedLinkIds
    )
    .use(remarkRehype, { allowDangerousHtml: false })
    .use(rehypeSlug)
    .use(rehypeCollectToc, toc)
    .use(rehypeKatex, { strict: false })
    .use(rehypeShikiHighlight)
    .use(rehypeCollectText, textOut)
    .use(rehypeStringify)
    .process(preprocessed)

  return {
    html: String(file),
    toc,
    unresolvedLinks,
    resolvedLinkIds,
    bodyText: textOut.text
  }
}

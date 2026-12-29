let activeId: string | null = null
let bound = false

function currentLinks(): Map<string, HTMLAnchorElement[]> {
  const links = new Map<string, HTMLAnchorElement[]>()
  for (const a of document.querySelectorAll<HTMLAnchorElement>(
    ".toc a[href^='#']"
  )) {
    const id = decodeURIComponent(a.getAttribute("href")!.slice(1))
    const list = links.get(id)
    if (list) list.push(a)
    else links.set(id, [a])
  }
  return links
}

function keepRailLinkVisible(anchor: HTMLAnchorElement) {
  const rail = anchor.closest(".site-rail") as HTMLElement | null
  if (!rail) return
  const railRect = rail.getBoundingClientRect()
  if (railRect.width === 0 || railRect.height === 0) return
  const linkRect = anchor.getBoundingClientRect()
  const margin = 12
  if (linkRect.top < railRect.top + margin) {
    rail.scrollTop -= railRect.top + margin - linkRect.top
  } else if (linkRect.bottom > railRect.bottom - margin) {
    rail.scrollTop += linkRect.bottom - (railRect.bottom - margin)
  }
}

function setActive(links: Map<string, HTMLAnchorElement[]>, id: string | null) {
  if (id === activeId) return
  if (activeId) {
    for (const a of links.get(activeId) ?? []) a.removeAttribute("aria-current")
  }
  if (id) {
    const anchors = links.get(id) ?? []
    for (const a of anchors) a.setAttribute("aria-current", "location")
    const label = anchors[0]?.textContent?.trim()
    if (label) {
      for (const el of document.querySelectorAll("[data-toc-current]")) {
        el.textContent = label
      }
    }
    const railAnchor = anchors.find(a => a.closest(".site-rail"))
    if (railAnchor) keepRailLinkVisible(railAnchor)
  }
  activeId = id
}

/**
 * Re-queries the TOC/headings on every call rather than caching them, so a
 * single scroll listener (bound once, below) stays correct even after
 * soft-router.ts swaps in a whole new page's content.
 */
function update() {
  const links = currentLinks()
  const headings = [...links.keys()]
    .map(id => document.getElementById(id))
    .filter((el): el is HTMLElement => el != null)
  if (headings.length === 0) return

  const threshold = 96
  const doc = document.documentElement
  const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 4
  let current = headings[0].id
  if (atBottom) {
    current = headings[headings.length - 1].id
  } else {
    for (const heading of headings) {
      if (heading.getBoundingClientRect().top - threshold <= 0) {
        current = heading.id
      } else {
        break
      }
    }
  }
  setActive(links, current)
}

export function initTocScrollspy() {
  if (bound) return
  bound = true

  let ticking = false
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        update()
        ticking = false
      })
    },
    { passive: true }
  )

  // On narrow screens the outline is a <details> above the note; close it
  // once a heading is picked so the jump target lands at the top.
  document.addEventListener("click", e => {
    const link = (e.target as HTMLElement).closest(".mobile-toc a")
    if (!link) return
    const details = link.closest(
      "details.mobile-toc"
    ) as HTMLDetailsElement | null
    if (details) details.open = false
  })

  update()
}

/** Called by soft-router.ts after swapping in a new page's content. */
export function refreshTocScrollspy() {
  activeId = null
  update()
}

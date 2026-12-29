import { For, Show } from "solid-js"
import type { NavNode } from "../content/types"
import { Layout } from "../components/Layout"
import { folderHref, pageHref } from "../lib/routes"
import { countPages } from "../content/nav"

export interface ContentsPageProps {
  navTree: NavNode
  cssHref: string
  jsHref: string
}

function countFolders(node: NavNode): number {
  let total = node.page ? 0 : 1
  for (const child of node.children) total += countFolders(child)
  return total
}

function ContentsFolder(props: { node: NavNode }) {
  const pages = () => props.node.children.filter(c => c.page)
  const folders = () => props.node.children.filter(c => !c.page)
  const count = () => countPages(props.node)

  return (
    <div class="contents-folder">
      <div class="contents-folder__head">
        <a
          class="contents-folder__link"
          href={folderHref(props.node.path)}
          title={`${count()} notes in ${props.node.name} and its subfolders`}
        >
          {props.node.name}
        </a>
        <span class="listing__count" aria-label={`${count()} notes`}>
          {count()}
        </span>
      </div>
      <Show when={pages().length > 0}>
        <ul class="contents-pages">
          <For each={pages()}>
            {child => (
              <li>
                <a
                  href={pageHref(child.page!.id)}
                  title={child.page!.frontmatter.title}
                >
                  {child.page!.frontmatter.title}
                </a>
              </li>
            )}
          </For>
        </ul>
      </Show>
      <Show when={folders().length > 0}>
        <div class="contents-subfolders">
          <For each={folders()}>{child => <ContentsFolder node={child} />}</For>
        </div>
      </Show>
    </div>
  )
}

export function ContentsPage(props: ContentsPageProps) {
  const sections = () => props.navTree.children.filter(c => !c.page)
  const rootPages = () => props.navTree.children.filter(c => c.page)
  const totalPages = () => countPages(props.navTree)
  const totalFolders = () => countFolders(props.navTree) - 1

  return (
    <Layout
      title="Contents"
      cssHref={props.cssHref}
      jsHref={props.jsHref}
      navTree={props.navTree}
      activeAncestors={new Set([""])}
      currentPage="contents"
    >
      <p class="contents-intro">
        Every note in ns-docs, grouped by folder. {totalPages()} notes across{" "}
        {totalFolders()} folders in {sections().length} sections; generated from
        the folder tree at build time, so new notes appear here automatically.
      </p>
      <Show when={sections().length > 0}>
        <nav class="contents-jump" aria-label="Sections">
          <For each={sections()}>
            {(section, index) => (
              <a class="contents-jump__link" href={`#section-${index() + 1}`}>
                <span>{section.name}</span>
                <span class="listing__count">{countPages(section)}</span>
              </a>
            )}
          </For>
        </nav>
      </Show>
      <div class="contents-sections">
        <For each={sections()}>
          {(section, index) => (
            <section
              class="contents-section"
              id={`section-${index() + 1}`}
              aria-labelledby={`section-${index() + 1}-title`}
            >
              <div class="contents-section__head">
                <h2
                  class="contents-section__title"
                  id={`section-${index() + 1}-title`}
                >
                  <a href={folderHref(section.path)}>{section.name}</a>
                </h2>
                <span
                  class="listing__count"
                  aria-label={`${countPages(section)} notes`}
                >
                  {countPages(section)}
                </span>
              </div>
              <For each={section.children.filter(c => !c.page)}>
                {folder => <ContentsFolder node={folder} />}
              </For>
              <Show when={section.children.filter(c => c.page).length > 0}>
                <ul class="contents-pages contents-pages--section">
                  <For each={section.children.filter(c => c.page)}>
                    {child => (
                      <li>
                        <a
                          href={pageHref(child.page!.id)}
                          title={child.page!.frontmatter.title}
                        >
                          {child.page!.frontmatter.title}
                        </a>
                      </li>
                    )}
                  </For>
                </ul>
              </Show>
            </section>
          )}
        </For>
        <Show when={rootPages().length > 0}>
          <section class="contents-section">
            <div class="contents-section__head">
              <h2 class="contents-section__title">Root notes</h2>
              <span class="listing__count">{rootPages().length}</span>
            </div>
            <ul class="contents-pages contents-pages--section">
              <For each={rootPages()}>
                {child => (
                  <li>
                    <a
                      href={pageHref(child.page!.id)}
                      title={child.page!.frontmatter.title}
                    >
                      {child.page!.frontmatter.title}
                    </a>
                  </li>
                )}
              </For>
            </ul>
          </section>
        </Show>
      </div>
    </Layout>
  )
}

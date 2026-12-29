import { For, Show } from "solid-js"
import type { NavNode } from "../content/types"
import { Layout } from "../components/Layout"
import {
  breadcrumbSegments,
  contentsHref,
  folderHref,
  pageHref
} from "../lib/routes"
import { ancestorPathsInclusive, countPages } from "../content/nav"

export interface FolderPageProps {
  node: NavNode
  navTree: NavNode
  cssHref: string
  jsHref: string
}

export function FolderPage(props: FolderPageProps) {
  const { node } = props
  const folders = node.children.filter(c => !c.page)
  const pages = node.children.filter(c => c.page)
  const title = node.name || "ns-docs"

  return (
    <Layout
      title={title}
      cssHref={props.cssHref}
      jsHref={props.jsHref}
      navTree={props.navTree}
      activeId={node.path}
      activeAncestors={new Set(ancestorPathsInclusive(node.path))}
      crumbs={node.path ? breadcrumbSegments(node.path) : []}
    >
      <Show when={node.path === ""}>
        <p class="mt-3 text-sm text-muted">
          Browse all {countPages(props.navTree)} notes by folder on the{" "}
          <a class="text-accent hover:underline" href={contentsHref()}>
            Contents
          </a>{" "}
          page.
        </p>
      </Show>
      <Show when={folders.length > 0}>
        <h2 class="mt-6 mb-2 text-xl font-semibold tracking-tight">Sections</h2>
        <ul class="listing my-3 flex list-none flex-col gap-0.5 p-0">
          <For each={folders}>
            {folder => (
              <li>
                <a
                  class="list-box-item listing__item"
                  href={folderHref(folder.path)}
                >
                  <span data-slot="label" class="listing__title">
                    {folder.name}
                  </span>{" "}
                  <span class="listing__count">({countPages(folder)})</span>
                </a>
              </li>
            )}
          </For>
        </ul>
      </Show>
      <Show when={pages.length > 0}>
        <h2 class="mt-6 mb-2 text-xl font-semibold tracking-tight">Pages</h2>
        <ul class="listing my-3 flex list-none flex-col gap-0.5 p-0">
          <For each={pages}>
            {child => (
              <li>
                <a
                  class="list-box-item listing__item listing__item--page"
                  href={pageHref(child.page!.id)}
                >
                  <span class="min-w-0 flex-1">
                    <span data-slot="label" class="listing__title">
                      {child.page!.frontmatter.title}
                    </span>
                    <Show when={child.page!.frontmatter.description}>
                      <span data-slot="description" class="listing__desc">
                        {child.page!.frontmatter.description}
                      </span>
                    </Show>
                  </span>
                </a>
              </li>
            )}
          </For>
        </ul>
      </Show>
    </Layout>
  )
}

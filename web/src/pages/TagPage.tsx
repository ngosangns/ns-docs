import { For, Show } from "solid-js"
import type { NavNode, Page } from "../content/types"
import { Layout } from "../components/Layout"
import { pageHref } from "../lib/routes"

export interface TagPageProps {
  tag: string
  pages: Page[]
  navTree: NavNode
  cssHref: string
  jsHref: string
}

export function TagPage(props: TagPageProps) {
  return (
    <Layout
      title={`#${props.tag}`}
      cssHref={props.cssHref}
      jsHref={props.jsHref}
      navTree={props.navTree}
      activeAncestors={new Set([""])}
    >
      <ul class="listing my-4 flex list-none flex-col gap-0.5 p-0">
        <For each={props.pages}>
          {page => (
            <li>
              <a
                class="list-box-item listing__item listing__item--page"
                href={pageHref(page.id)}
              >
                <span class="min-w-0 flex-1">
                  <span data-slot="label" class="listing__title">
                    {page.frontmatter.title}
                  </span>
                  <Show when={page.frontmatter.description}>
                    <span data-slot="description" class="listing__desc">
                      {page.frontmatter.description}
                    </span>
                  </Show>
                </span>
              </a>
            </li>
          )}
        </For>
      </ul>
    </Layout>
  )
}

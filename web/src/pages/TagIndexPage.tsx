import { For } from "solid-js"
import type { NavNode } from "../content/types"
import { Layout } from "../components/Layout"
import { tagHref } from "../lib/routes"

export interface TagIndexPageProps {
  tags: { tag: string; count: number }[]
  navTree: NavNode
  cssHref: string
  jsHref: string
}

export function TagIndexPage(props: TagIndexPageProps) {
  return (
    <Layout
      title="Tags"
      cssHref={props.cssHref}
      jsHref={props.jsHref}
      navTree={props.navTree}
      activeAncestors={new Set([""])}
    >
      <ul class="listing my-4 flex list-none flex-col gap-0.5 p-0">
        <For each={props.tags}>
          {({ tag, count }) => (
            <li>
              <a class="list-box-item listing__item" href={tagHref(tag)}>
                <span data-slot="label" class="listing__title">
                  #{tag}
                </span>{" "}
                <span class="listing__count">({count})</span>
              </a>
            </li>
          )}
        </For>
      </ul>
    </Layout>
  )
}

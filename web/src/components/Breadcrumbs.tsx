import { For } from "solid-js"
import { folderHref } from "../lib/routes"

export interface Crumb {
  name: string
  path: string
}

export function Breadcrumbs(props: { crumbs: Crumb[] }) {
  return (
    <nav
      class="breadcrumbs mb-4 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-muted"
      aria-label="Breadcrumb"
    >
      <span class="breadcrumbs__item">
        <a class="breadcrumbs__link" href="/">
          Home
        </a>
      </span>
      <For each={props.crumbs}>
        {(crumb, i) => (
          <>
            <span
              class="breadcrumbs__separator size-auto leading-5 text-muted"
              aria-hidden="true"
            >
              /
            </span>
            <span class="breadcrumbs__item">
              {i() === props.crumbs.length - 1 ? (
                <span
                  class="breadcrumbs__link"
                  data-current="true"
                  aria-current="page"
                >
                  {crumb.name}
                </span>
              ) : (
                <a class="breadcrumbs__link" href={folderHref(crumb.path)}>
                  {crumb.name}
                </a>
              )}
            </span>
          </>
        )}
      </For>
    </nav>
  )
}

import { For, Show } from "solid-js"
import { pageHref } from "../lib/routes"

export interface BacklinkEntry {
  id: string
  title: string
}

export function Backlinks(props: { entries: BacklinkEntry[] }) {
  return (
    <div class="rail-section backlinks">
      <p class="rail-section__title">Backlinks</p>
      <Show
        when={props.entries.length > 0}
        fallback={<p class="empty-state">No pages link here yet.</p>}
      >
        <ul class="m-0 flex list-none flex-col gap-0.5 p-0 text-sm">
          <For each={props.entries}>
            {entry => (
              <li>
                <a
                  class="list-box-item px-2 py-1.5 text-sm leading-snug text-foreground"
                  href={pageHref(entry.id)}
                >
                  {entry.title}
                </a>
              </li>
            )}
          </For>
        </ul>
      </Show>
    </div>
  )
}

import { For, Show } from "solid-js"
import { tagHref } from "../lib/routes"

export function TagList(props: { tags: string[] }) {
  return (
    <Show when={props.tags.length > 0}>
      <div class="tag-list my-2 flex flex-wrap gap-2">
        <For each={props.tags}>
          {tag => (
            <a
              class="chip chip--sm chip--soft chip--default tag-chip"
              href={tagHref(tag)}
            >
              <span class="chip__label">#{tag}</span>
            </a>
          )}
        </For>
      </div>
    </Show>
  )
}

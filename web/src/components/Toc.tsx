import { For, Show } from "solid-js"
import type { TocEntry } from "../content/types"

function TocList(props: { entries: TocEntry[] }) {
  const minDepth = () => Math.min(...props.entries.map(e => e.depth))
  return (
    <ul>
      <For each={props.entries}>
        {entry => (
          <li
            style={{
              "padding-left": `${(entry.depth - minDepth()) * 0.75}rem`
            }}
          >
            <a href={`#${entry.id}`}>{entry.text}</a>
          </li>
        )}
      </For>
    </ul>
  )
}

export function Toc(props: { entries: TocEntry[] }) {
  return (
    <Show when={props.entries.length > 0}>
      <nav class="rail-section toc" aria-label="On this page">
        <p class="rail-section__title">On this page</p>
        <TocList entries={props.entries} />
      </nav>
    </Show>
  )
}

export function MobileToc(props: { entries: TocEntry[] }) {
  return (
    <Show when={props.entries.length > 0}>
      <details class="mobile-toc toc" open>
        <summary class="mobile-toc__summary">
          <span class="folder-tree__chevron" aria-hidden="true" />
          <span class="mobile-toc__label">On this page</span>
          <span class="mobile-toc__current" data-toc-current>
            Jump to section
          </span>
        </summary>
        <nav class="mobile-toc__panel" aria-label="On this page">
          <TocList entries={props.entries} />
        </nav>
      </details>
    </Show>
  )
}

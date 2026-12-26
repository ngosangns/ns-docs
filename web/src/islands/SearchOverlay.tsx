import { createSignal, For, Show, onMount, onCleanup } from "solid-js"
import LoaderCircle from "lucide-solid/icons/loader-circle"
import Search from "lucide-solid/icons/search"
import X from "lucide-solid/icons/x"
import type MiniSearch from "minisearch"
import { SEARCH_INDEX_OPTIONS, type SearchDoc } from "../lib/search-schema"

// Only fields declared in SEARCH_INDEX_OPTIONS.storeFields (plus id/score)
// actually come back from MiniSearch#search - not the full SearchDoc.
type SearchResult = Pick<SearchDoc, "title" | "description" | "route"> & {
  id: string
  score: number
}

let indexPromise: Promise<MiniSearch<SearchDoc>> | null = null

function loadIndex(): Promise<MiniSearch<SearchDoc>> {
  if (!indexPromise) {
    indexPromise = Promise.all([
      import("minisearch").then(m => m.default),
      fetch("/search-index.json").then(r => r.text())
    ]).then(([MiniSearch, json]) =>
      MiniSearch.loadJSON<SearchDoc>(json, SEARCH_INDEX_OPTIONS)
    )
  }
  return indexPromise
}

export function SearchOverlay(props: { triggerId: string }) {
  const [isOpen, setIsOpen] = createSignal(false)
  const [query, setQuery] = createSignal("")
  const [results, setResults] = createSignal<SearchResult[]>([])
  const [loading, setLoading] = createSignal(false)
  let inputRef: HTMLInputElement | undefined
  let dialogRef: HTMLDialogElement | undefined

  const reset = () => {
    setQuery("")
    setResults([])
    setLoading(false)
  }
  const open = () => {
    if (isOpen()) return
    setIsOpen(true)
    setLoading(true)
    loadIndex().then(() => setLoading(false))
    dialogRef?.showModal()
    queueMicrotask(() => inputRef?.focus())
  }
  const close = () => {
    setIsOpen(false)
    reset()
    if (dialogRef?.open) dialogRef.close()
  }
  const clear = () => {
    setQuery("")
    setResults([])
    inputRef?.focus()
  }
  const onDialogClose = () => {
    setIsOpen(false)
    reset()
  }

  const runQuery = async (q: string) => {
    setQuery(q)
    if (q.trim() === "") {
      setResults([])
      return
    }
    const index = await loadIndex()
    const hits = index.search(q).slice(0, 20) as unknown as SearchResult[]
    setResults(hits)
  }

  onMount(() => {
    const trigger = document.getElementById(props.triggerId)
    trigger?.addEventListener("click", open)
    dialogRef?.addEventListener("close", onDialogClose)

    const onKeydown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const typing =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)

      if (
        (e.key === "k" && (e.metaKey || e.ctrlKey)) ||
        (e.key === "/" && !typing)
      ) {
        e.preventDefault()
        isOpen() ? close() : open()
        return
      }
      if (e.key === "Escape" && isOpen()) {
        e.preventDefault()
        close()
      }
    }
    document.addEventListener("keydown", onKeydown)
    onCleanup(() => {
      trigger?.removeEventListener("click", open)
      dialogRef?.removeEventListener("close", onDialogClose)
      document.removeEventListener("keydown", onKeydown)
    })
  })

  return (
    <dialog
      ref={dialogRef}
      class="search-dialog"
      aria-label="Search the knowledge base"
      onClick={e => {
        if (e.target === dialogRef) close()
      }}
    >
      <div class="flex shrink-0 items-center gap-2 border-b border-border p-3">
        <div class="search-field search-field--primary search-field--full-width">
          <div class="search-field__group search-field__group--full-width">
            <Search
              class="search-field__search-icon"
              data-slot="search-field-search-icon"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              class="search-field__input"
              type="search"
              placeholder="Search the knowledge base…"
              aria-label="Search the knowledge base"
              autocomplete="off"
              spellcheck={false}
              value={query()}
              onInput={e => runQuery(e.currentTarget.value)}
            />
            <Show when={query().trim() !== ""}>
              <button
                type="button"
                class="close-button close-button--default search-field__clear-button"
                aria-label="Clear search"
                onClick={clear}
              >
                <X data-slot="close-button-icon" aria-hidden="true" />
              </button>
            </Show>
          </div>
        </div>
        <button
          type="button"
          class="close-button close-button--default"
          aria-label="Close search"
          onClick={close}
        >
          <X aria-hidden="true" />
        </button>
      </div>
      <Show when={loading()}>
        <p
          class="flex items-center gap-2 px-4 py-3 text-sm text-muted"
          role="status"
        >
          <LoaderCircle class="size-4 animate-spin" aria-hidden="true" />
          Loading index…
        </p>
      </Show>
      <Show
        when={!loading() && query().trim() !== "" && results().length === 0}
      >
        <p class="empty-state px-4 py-3">No results.</p>
      </Show>
      <ul class="search-results m-0 min-h-0 flex-1 list-none overflow-y-auto p-2">
        <For each={results()}>
          {result => (
            <li>
              <a
                class="list-box-item flex-col items-start gap-0.5 px-3 py-2 text-foreground"
                href={result.route}
                onClick={close}
              >
                <span data-slot="label" class="font-medium">
                  {result.title}
                </span>
                <Show when={result.description}>
                  <span
                    data-slot="description"
                    class="text-sm leading-snug text-muted"
                  >
                    {result.description}
                  </span>
                </Show>
              </a>
            </li>
          )}
        </For>
      </ul>
    </dialog>
  )
}

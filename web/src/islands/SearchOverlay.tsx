import { createSignal, For, Show, onMount, onCleanup } from "solid-js"
import LoaderCircle from "lucide-solid/icons/loader-circle"
import Search from "lucide-solid/icons/search"
import X from "lucide-solid/icons/x"
import type MiniSearch from "minisearch"
import { SEARCH_INDEX_OPTIONS, type SearchDoc } from "../lib/search-schema"

interface SearchResult {
  title: string
  description: string
  route: string
}

const MAX_RESULTS = 20
const DEBOUNCE_MS = 80

let indexPromise: Promise<MiniSearch<SearchDoc>> | null = null

function loadIndex(): Promise<MiniSearch<SearchDoc>> {
  if (!indexPromise) {
    indexPromise = Promise.all([
      import("minisearch").then(m => m.default),
      fetch("/search-index.json").then(r => {
        if (!r.ok) throw new Error(`Search index fetch failed: ${r.status}`)
        return r.text()
      })
    ])
      .then(([MiniSearch, json]) =>
        MiniSearch.loadJSON<SearchDoc>(json, SEARCH_INDEX_OPTIONS)
      )
      .catch(err => {
        indexPromise = null
        throw err
      })
  }
  return indexPromise
}

export function SearchOverlay(props: { triggerId: string }) {
  const [isOpen, setIsOpen] = createSignal(false)
  const [query, setQuery] = createSignal("")
  const [results, setResults] = createSignal<SearchResult[]>([])
  const [loading, setLoading] = createSignal(false)
  const [error, setError] = createSignal(false)
  const [activeIndex, setActiveIndex] = createSignal(-1)
  let inputRef: HTMLInputElement | undefined
  let dialogRef: HTMLDialogElement | undefined
  let listRef: HTMLUListElement | undefined
  let ready = false
  let requestSeq = 0
  let debounceTimer: number | undefined

  const prepare = () =>
    loadIndex().then(index => {
      ready = true
      return index
    })

  const clearDebounce = () => {
    if (debounceTimer !== undefined) {
      clearTimeout(debounceTimer)
      debounceTimer = undefined
    }
  }

  const reset = () => {
    clearDebounce()
    requestSeq++
    setQuery("")
    setResults([])
    setActiveIndex(-1)
    setLoading(false)
    setError(false)
  }

  const runQuery = async (q: string) => {
    setQuery(q)
    setActiveIndex(-1)
    if (q.trim() === "") {
      requestSeq++
      setResults([])
      setError(false)
      return
    }
    const seq = ++requestSeq
    try {
      const index = await loadIndex()
      if (seq !== requestSeq) return
      let hits = index.search(q)
      const terms = q.trim().split(/\s+/)
      if (hits.length === 0 && terms.every(term => term.length >= 3)) {
        hits = index.search(q, {
          combineWith: "AND",
          prefix: true,
          fuzzy: 0.2
        })
      }
      hits = hits.slice(0, MAX_RESULTS)
      setResults(
        hits.map(hit => ({
          title: String(hit.title ?? ""),
          description: String(hit.description ?? ""),
          route: String(hit.route ?? "")
        }))
      )
      setError(false)
    } catch {
      if (seq !== requestSeq) return
      setResults([])
      setError(true)
    }
  }

  const open = () => {
    if (isOpen()) return
    setIsOpen(true)
    setError(false)
    dialogRef?.showModal()
    queueMicrotask(() => inputRef?.focus())
    if (ready) return
    setLoading(true)
    prepare()
      .then(() => {
        setLoading(false)
        if (query().trim() !== "") void runQuery(query())
      })
      .catch(() => {
        setLoading(false)
        setError(true)
      })
  }

  const close = () => {
    setIsOpen(false)
    reset()
    if (dialogRef?.open) dialogRef.close()
  }

  const onDialogClose = () => {
    setIsOpen(false)
    reset()
  }

  const clear = () => {
    clearDebounce()
    requestSeq++
    setQuery("")
    setResults([])
    setActiveIndex(-1)
    setError(false)
    inputRef?.focus()
  }

  const onInput = (value: string) => {
    setQuery(value)
    clearDebounce()
    if (value.trim() === "") {
      void runQuery("")
      return
    }
    debounceTimer = window.setTimeout(() => {
      debounceTimer = undefined
      void runQuery(value)
    }, DEBOUNCE_MS)
  }

  const moveActive = (delta: number) => {
    const count = results().length
    if (count === 0) return
    const prev = activeIndex()
    const next =
      prev < 0 ? (delta > 0 ? 0 : count - 1) : (prev + delta + count) % count
    setActiveIndex(next)
    queueMicrotask(() => {
      listRef
        ?.querySelector<HTMLElement>(`[data-result-index="${next}"]`)
        ?.scrollIntoView({ block: "nearest" })
    })
  }

  const onInputKeydown = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      moveActive(1)
      return
    }
    if (e.key === "ArrowUp") {
      e.preventDefault()
      moveActive(-1)
      return
    }
    if (e.key === "Enter" && activeIndex() >= 0) {
      e.preventDefault()
      listRef
        ?.querySelector<HTMLAnchorElement>(
          `[data-result-index="${activeIndex()}"]`
        )
        ?.click()
    }
  }

  onMount(() => {
    const trigger = document.getElementById(props.triggerId)
    const warm = () => {
      void prepare().catch(() => {})
    }
    trigger?.addEventListener("click", open)
    trigger?.addEventListener("pointerenter", warm)
    trigger?.addEventListener("pointerdown", warm)
    trigger?.addEventListener("focus", warm)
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
      clearDebounce()
      trigger?.removeEventListener("click", open)
      trigger?.removeEventListener("pointerenter", warm)
      trigger?.removeEventListener("pointerdown", warm)
      trigger?.removeEventListener("focus", warm)
      dialogRef?.removeEventListener("close", onDialogClose)
      document.removeEventListener("keydown", onKeydown)
    })
  })

  return (
    <dialog
      ref={dialogRef}
      class="search-dialog"
      aria-label="Search ns-docs"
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
              placeholder="Search ns-docs…"
              aria-label="Search ns-docs"
              autocomplete="off"
              spellcheck={false}
              value={query()}
              onInput={e => onInput(e.currentTarget.value)}
              onKeyDown={onInputKeydown}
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
      <Show when={!loading() && error()}>
        <p class="empty-state px-4 py-3" role="alert">
          Search is unavailable.
        </p>
      </Show>
      <Show
        when={
          !loading() &&
          !error() &&
          query().trim() !== "" &&
          results().length === 0
        }
      >
        <p class="empty-state px-4 py-3" role="status">
          No results.
        </p>
      </Show>
      <ul
        ref={listRef}
        class="search-results m-0 min-h-0 flex-1 list-none overflow-y-auto p-2"
      >
        <For each={results()}>
          {(result, i) => (
            <li>
              <a
                class={`list-box-item search-result flex-col items-start gap-0.5 px-3 py-2 text-foreground${
                  activeIndex() === i() ? " search-result--active" : ""
                }`}
                data-result-index={i()}
                href={result.route}
                onClick={close}
                onPointerMove={() => setActiveIndex(i())}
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

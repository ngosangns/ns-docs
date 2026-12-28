import type MiniSearch from "minisearch"

export interface SearchDoc {
  id: string
  title: string
  description: string
  tags: string
  body: string
  route: string
}

/** Folds Vietnamese diacritics (and đ) so queries typed without accents match
 *  the accented text indexed from the notes. */
export function foldText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
}

/** Shared between the build-time indexer and the client search island so
 * `MiniSearch.loadJSON` reconstructs an index with matching field config. */
export const SEARCH_INDEX_OPTIONS: ConstructorParameters<
  typeof MiniSearch<SearchDoc>
>[0] = {
  fields: ["title", "description", "tags", "body"],
  storeFields: ["title", "description", "route"],
  processTerm: term => {
    const folded = foldText(term)
    return folded.length > 0 ? folded : null
  },
  searchOptions: {
    boost: { title: 4, description: 2, tags: 2, body: 1 },
    combineWith: "AND",
    prefix: false,
    fuzzy: false
  }
}

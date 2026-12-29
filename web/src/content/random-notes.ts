import type { Page } from "./types"

export const RANDOM_NOTES_PATH = "/random-notes.json"

export function isRandomEligibleId(id: string): boolean {
  return !/(^|\/)(index|log)$/i.test(id)
}

export function randomNoteRoutes(pages: Page[]): string[] {
  return pages
    .filter(page => isRandomEligibleId(page.id))
    .map(page => page.route)
}

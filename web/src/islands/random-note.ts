import { navigateTo } from "./soft-router"
import { RANDOM_NOTES_PATH, isRandomEligibleId } from "../content/random-notes"

let poolPromise: Promise<string[]> | null = null

function loadPool(): Promise<string[]> {
  if (!poolPromise) {
    poolPromise = fetch(RANDOM_NOTES_PATH)
      .then(res => {
        if (!res.ok) throw new Error(`Random notes fetch failed: ${res.status}`)
        return res.json() as Promise<unknown>
      })
      .then(data => {
        if (!Array.isArray(data)) throw new Error("Invalid random notes pool")
        return data.filter(
          (route): route is string =>
            typeof route === "string" && route.startsWith("/")
        )
      })
      .catch(err => {
        poolPromise = null
        throw err
      })
  }
  return poolPromise
}

function normalizePathname(input: string): string {
  try {
    const decoded = decodeURI(new URL(input, location.href).pathname)
    const trimmed = decoded.replace(/\/+$/, "")
    return trimmed === "" ? "/" : trimmed
  } catch {
    return input
  }
}

function pickRandom(routes: string[]): string | null {
  const current = normalizePathname(location.pathname)
  const candidates = routes.filter(route => {
    const pathname = normalizePathname(route)
    if (pathname === current) return false
    return isRandomEligibleId(pathname.replace(/^\/+/, ""))
  })
  if (candidates.length === 0) return null
  const values = new Uint32Array(1)
  crypto.getRandomValues(values)
  return candidates[values[0] % candidates.length]
}

export function initRandomNote() {
  const btn = document.getElementById("random-note") as HTMLButtonElement | null
  if (!btn) return

  const warm = () => {
    void loadPool().catch(() => {})
  }
  btn.addEventListener("pointerenter", warm, { passive: true })
  btn.addEventListener("pointerdown", warm, { passive: true })
  btn.addEventListener("focus", warm)

  btn.addEventListener("click", async () => {
    if (btn.getAttribute("aria-busy") === "true") return
    btn.setAttribute("aria-busy", "true")
    try {
      const routes = await loadPool()
      const next = pickRandom(routes)
      if (next) await navigateTo(next)
    } catch (err) {
      console.error(err)
    } finally {
      btn.removeAttribute("aria-busy")
    }
  })
}

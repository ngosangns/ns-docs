import type { JSX } from "solid-js"
import { Show } from "solid-js"
import type { NavNode, TocEntry, PageFrontmatter } from "../content/types"
import Menu from "lucide-solid/icons/menu"
import Search from "lucide-solid/icons/search"
import SunMoon from "lucide-solid/icons/sun-moon"
import Dices from "lucide-solid/icons/dices"
import X from "lucide-solid/icons/x"
import { FolderTree } from "./FolderTree"
import { Toc } from "./Toc"
import { Backlinks, type BacklinkEntry } from "./Backlinks"
import { Breadcrumbs, type Crumb } from "./Breadcrumbs"
import { TagList } from "./TagChip"
import { contentsHref } from "../lib/routes"

export interface LayoutProps {
  title: string
  description?: string
  cssHref: string
  jsHref: string
  navTree: NavNode
  activeAncestors: ReadonlySet<string>
  activeId?: string
  currentPage?: "contents"
  crumbs?: Crumb[]
  toc?: TocEntry[]
  backlinks?: BacklinkEntry[]
  frontmatter?: PageFrontmatter
  children: JSX.Element
}

const FOUC_GUARD =
  '(function(){document.documentElement.classList.add("js");try{' +
  'var t=localStorage.getItem("theme");' +
  'if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t}' +
  'var w=parseInt(localStorage.getItem("sidebar-width")||"",10);' +
  "if(w>=160&&w<=480){" +
  'document.documentElement.style.setProperty("--sidebar-width",w+"px")}' +
  "}catch(e){}})();"

/* Critical styles for the boot loader, inlined into <head> so the overlay
   exists from the first paint. Colours are literals mirrored from palette.css
   because the variables are not defined before the stylesheet loads. */
const LOADER_CRITICAL_CSS =
  "#page-loader{position:fixed;inset:0;z-index:300;display:none;" +
  "align-items:center;justify-content:center;background:#f0f0f3;" +
  "transition:opacity 200ms cubic-bezier(0.16,1,0.3,1)}" +
  ":root.js #page-loader{display:flex}" +
  "#page-loader .page-loader__spinner{width:32px;height:32px;" +
  "border-radius:50%;border:3px solid #d9d9e0;border-top-color:#6e56cf;" +
  "animation:page-loader-spin .8s linear infinite}" +
  "@keyframes page-loader-spin{to{transform:rotate(360deg)}}" +
  "#page-loader.page-loader--done{opacity:0;pointer-events:none;" +
  "visibility:hidden;transition:opacity 200ms cubic-bezier(0.16,1,0.3,1)," +
  "visibility 0s linear 200ms}" +
  ':root[data-theme="dark"] #page-loader{background:#111113}' +
  ':root[data-theme="dark"] #page-loader .page-loader__spinner{' +
  "border-color:#363a3f;border-top-color:#baa7ff}" +
  "@media (prefers-color-scheme:dark){" +
  ":root:not([data-theme=light]) #page-loader{background:#111113}" +
  ":root:not([data-theme=light]) #page-loader .page-loader__spinner{" +
  "border-color:#363a3f;border-top-color:#baa7ff}}" +
  "@media (prefers-reduced-motion:reduce){#page-loader .page-loader__spinner{animation:none}}"

export function Layout(props: LayoutProps) {
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{props.title}</title>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="RSS"
          href="/rss.xml"
        />
        <Show when={props.description}>
          <meta name="description" content={props.description} />
        </Show>
        <Show when={props.cssHref}>
          <link rel="stylesheet" href={props.cssHref} />
        </Show>
        <style innerHTML={LOADER_CRITICAL_CSS} />
        <script innerHTML={FOUC_GUARD} />
        <script type="module" src={props.jsHref} />
      </head>
      <body class="bg-background font-sans text-foreground antialiased">
        <div
          id="page-loader"
          class="page-loader"
          role="status"
          aria-label="Loading"
        >
          <div class="page-loader__spinner" />
        </div>
        <div id="nav-progress" class="nav-progress" aria-hidden="true" />
        <header class="site-header sticky top-0 z-40 flex h-14 items-center gap-2 border-b border-border bg-surface px-3 sm:gap-3 sm:px-4">
          <button
            id="nav-toggle"
            type="button"
            class="button button--ghost button--icon-only nav-toggle"
            aria-label="Toggle navigation"
            aria-expanded="false"
            aria-controls="site-sidebar"
          >
            <Menu class="nav-toggle__open" aria-hidden="true" />
            <X class="nav-toggle__close" aria-hidden="true" />
          </button>
          <a
            class="site-header__title min-w-0 font-semibold leading-tight text-foreground no-underline hover:text-foreground"
            href="/"
          >
            ns-docs
          </a>
          <div class="flex-1" />
          <a
            class="site-header__link button button--ghost button--sm"
            href={contentsHref()}
            aria-current={props.currentPage === "contents" ? "page" : undefined}
          >
            Contents
          </a>
          <button
            id="search-trigger"
            type="button"
            class="search-trigger button button--secondary button--sm"
            aria-label="Search"
          >
            <Search aria-hidden="true" />
            <span class="search-trigger__label">Search</span>
            <kbd class="kbd kbd--light h-5 px-1.5 text-xs">/</kbd>
          </button>
          <button
            id="random-note"
            type="button"
            class="button button--ghost button--icon-only"
            aria-label="Open a random note"
            title="Open a random note"
          >
            <Dices aria-hidden="true" />
          </button>
          <button
            id="theme-toggle"
            type="button"
            class="button button--ghost button--icon-only"
            aria-label="Toggle dark mode"
          >
            <SunMoon aria-hidden="true" />
          </button>
        </header>
        <div class="nav-backdrop" id="nav-backdrop" />
        <div class="site-shell">
          <aside
            class="site-sidebar border-r border-border bg-surface px-4 py-6"
            id="site-sidebar"
          >
            <FolderTree
              node={props.navTree}
              activeAncestors={props.activeAncestors}
              activeId={props.activeId}
            />
          </aside>
          <div
            id="sidebar-resizer"
            class="sidebar-resizer"
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize sidebar"
            tabindex="0"
            title="Drag to resize, double-click to reset"
          />
          <main class="site-main min-w-0 px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
            <div class="site-main__inner mx-auto w-full rounded-3xl bg-surface p-5 shadow-surface sm:p-8">
              <Show when={props.crumbs && props.crumbs.length > 0}>
                <Breadcrumbs crumbs={props.crumbs!} />
              </Show>
              <h1 class="text-2xl font-semibold tracking-tight sm:text-3xl">
                {props.title}
              </h1>
              <Show when={props.frontmatter}>
                {frontmatter => (
                  <div class="mt-3 mb-6 flex flex-col gap-1 text-sm text-muted">
                    <TagList tags={frontmatter().tags} />
                    <Show when={frontmatter().timestamp}>
                      <p>Updated: {frontmatter().timestamp!.slice(0, 10)}</p>
                    </Show>
                    <Show when={frontmatter().resource}>
                      <p>
                        <a
                          class="text-accent hover:underline"
                          href={frontmatter().resource}
                        >
                          Source
                        </a>
                      </p>
                    </Show>
                  </div>
                )}
              </Show>
              {props.children}
            </div>
          </main>
          <aside class="site-rail border-l border-border bg-surface px-4 py-6">
            <Show when={props.toc && props.toc.length > 0}>
              <Toc entries={props.toc!} />
            </Show>
            <Show when={props.backlinks}>
              <Backlinks entries={props.backlinks!} />
            </Show>
          </aside>
        </div>
        <div id="search-root" />
      </body>
    </html>
  )
}

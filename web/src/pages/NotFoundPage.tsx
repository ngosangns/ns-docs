import ArrowLeft from "lucide-solid/icons/arrow-left"
import type { NavNode } from "../content/types"
import { Layout } from "../components/Layout"

export function NotFoundPage(props: {
  navTree: NavNode
  cssHref: string
  jsHref: string
}) {
  return (
    <Layout
      title="Page not found"
      cssHref={props.cssHref}
      jsHref={props.jsHref}
      navTree={props.navTree}
      activeAncestors={new Set([""])}
    >
      <div class="empty-state mt-4 flex flex-col items-start gap-4 p-0">
        <p class="text-base text-muted">
          The page you were looking for doesn't exist.
        </p>
        <p>
          <a class="button button--primary" href="/">
            <ArrowLeft aria-hidden="true" />
            Back to the home page
          </a>
        </p>
      </div>
    </Layout>
  )
}

import { For } from "solid-js"
import type { NavNode } from "../content/types"
import { folderHref, pageHref } from "../lib/routes"

// Large archives show as one link to their folder page. The tree is part of
// every page, so listing hundreds of posts here would double the site's weight.
const COMPACT_FOLDERS: ReadonlySet<string> = new Set([
  "Life/Garment Industry/Hung Can Posts"
])

interface FolderTreeListProps {
  nodes: NavNode[]
  activeAncestors: ReadonlySet<string>
  activeId?: string
}

function FolderTreeList(props: FolderTreeListProps) {
  return (
    <ul>
      <For each={props.nodes}>
        {node =>
          node.page ? (
            <li>
              <a
                href={pageHref(node.page.id)}
                title={node.page.frontmatter.title}
                aria-current={
                  props.activeId === node.page.id ? "page" : undefined
                }
              >
                {node.page.frontmatter.title}
              </a>
            </li>
          ) : COMPACT_FOLDERS.has(node.path) ? (
            <li>
              <a
                href={folderHref(node.path)}
                title={node.name}
                aria-current={
                  props.activeAncestors.has(node.path) ? "page" : undefined
                }
              >
                {node.name}
              </a>
            </li>
          ) : (
            <li>
              <details
                data-path={node.path}
                data-active-path={
                  props.activeAncestors.has(node.path) ? "" : undefined
                }
                open={props.activeAncestors.has(node.path)}
              >
                <summary title={node.name}>
                  <span class="folder-tree__chevron" aria-hidden="true" />
                  <span class="folder-tree__label">{node.name}</span>
                </summary>
                <FolderTreeList
                  nodes={node.children}
                  activeAncestors={props.activeAncestors}
                  activeId={props.activeId}
                />
              </details>
            </li>
          )
        }
      </For>
    </ul>
  )
}

export interface FolderTreeProps {
  node: NavNode
  activeAncestors: ReadonlySet<string>
  activeId?: string
}

export function FolderTree(props: FolderTreeProps) {
  return (
    <nav class="folder-tree" aria-label="Folder navigation">
      <FolderTreeList
        nodes={props.node.children}
        activeAncestors={props.activeAncestors}
        activeId={props.activeId}
      />
    </nav>
  )
}

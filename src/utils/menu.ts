import type { RouteRecordRaw } from 'vue-router'

/** Node of the sidebar menu tree */
export interface MenuItem {
  path: string
  title: string
  icon?: string
  children?: MenuItem[]
}

/** Join parent & child paths */
export function resolvePath(basePath: string, path: string): string {
  if (path.startsWith('/')) return path
  return `${basePath.replace(/\/+$/, '')}/${path}`
}

/** Build a menu tree from route records (filters out hidden & untitled nodes) */
export function buildMenuTree(routes: RouteRecordRaw[], basePath = ''): MenuItem[] {
  return routes
    .filter((route) => route.meta?.title && !route.meta.hidden)
    .map((route) => {
      const path = resolvePath(basePath, route.path)
      const children = route.children ? buildMenuTree(route.children, path) : []
      return {
        path,
        title: route.meta!.title!,
        icon: route.meta?.icon,
        children: children.length ? children : undefined,
      }
    })
}

/** Find the first leaf under a menu node (used to navigate in collapsed mode) */
export function findFirstLeaf(item: MenuItem): MenuItem {
  if (item.children?.length) return findFirstLeaf(item.children[0])
  return item
}

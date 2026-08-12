import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { RouteRecordRaw } from 'vue-router'

import { asyncRoutes, constantRoutes } from '@/router/routes'
import { buildMenuTree, type MenuItem } from '@/utils/menu'

/**
 * Permission store: manages accessible routes and the sidebar menu tree.
 * Permission filtering is not enabled yet; all routes are registered by default.
 * When auth is added, filter asyncRoutes by the current user's roles/permissions.
 */
export const usePermissionStore = defineStore('permission', () => {
  /** Routes accessible to the current user (static + dynamic) */
  const routes = ref<RouteRecordRaw[]>([])

  /** Generate accessible routes and return the dynamic ones for router.addRoute() */
  function generateRoutes(): RouteRecordRaw[] {
    routes.value = [...constantRoutes, ...asyncRoutes]
    return asyncRoutes
  }

  /** Build the sidebar menu tree from accessible routes */
  function getMenuTree(): MenuItem[] {
    const layoutRoute = routes.value.find((route) => route.path === '/')
    return layoutRoute?.children ? buildMenuTree(layoutRoute.children, '/') : []
  }

  return { routes, generateRoutes, getMenuTree }
})

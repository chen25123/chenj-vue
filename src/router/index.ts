import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

import { constantRoutes } from './routes'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: constantRoutes,
  scrollBehavior: () => ({ top: 0 }),
})

// Auth & permission guard entry point.
// TODO: when login is enabled, validate token & permissions here and redirect to /login.
router.beforeEach(() => {
  return true
})

// Register dynamic routes at runtime (called by permission store after login).
export function registerDynamicRoutes(routes: RouteRecordRaw[]) {
  routes.forEach((route) => router.addRoute(route))
}

router.afterEach((to) => {
  const title = to.meta.title
  document.title = title ? `${title} - SaaS Admin` : 'SaaS Admin'
})

export default router

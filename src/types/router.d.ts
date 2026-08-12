import 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    /** Page & menu title */
    title?: string
    /** Menu icon */
    icon?: string
    /** Hide from the sidebar menu */
    hidden?: boolean
    /** Whether the route requires authentication (enabled after auth is added) */
    requiresAuth?: boolean
  }
}

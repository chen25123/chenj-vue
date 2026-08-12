import type { RouteRecordRaw } from 'vue-router'

import AdminLayout from '@/layouts/AdminLayout.vue'

/**
 * Static routes: always registered, no login required.
 * After permission is enabled, the sidebar menu is generated from
 * static routes + dynamic routes (see stores/permission.ts).
 */
export const constantRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录', hidden: true },
  },
  {
    path: '/404',
    name: 'NotFound',
    component: () => import('@/views/error/404.vue'),
    meta: { title: '404', hidden: true },
  },
  {
    path: '/',
    name: 'Root',
    component: AdminLayout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '仪表盘', icon: '▦' },
      },
      {
        path: 'product',
        name: 'Product',
        redirect: '/product/category',
        meta: { title: '产品中心', icon: '▤' },
        children: [
          {
            path: 'category',
            name: 'ProductCategory',
            component: () => import('@/views/product/category/index.vue'),
            meta: { title: '产品类型管理', icon: '◈' },
          },
          {
            path: 'list',
            name: 'ProductList',
            component: () => import('@/views/product/list/index.vue'),
            meta: { title: '产品管理', icon: '✎' },
          },
        ],
      },
      {
        path: 'customer',
        name: 'Customer',
        component: () => import('@/views/customer/index.vue'),
        meta: { title: '客户管理', icon: '◉' },
      },
      {
        path: 'supplier',
        name: 'Supplier',
        component: () => import('@/views/supplier/index.vue'),
        meta: { title: '供应商管理', icon: '◎' },
      },
      {
        path: 'sales',
        name: 'Sales',
        redirect: '/sales/order',
        meta: { title: '销售管理', icon: '▣' },
        children: [
          {
            path: 'order',
            name: 'SalesOrder',
            component: () => import('@/views/sales/order/index.vue'),
            meta: { title: '销售订单', icon: '✓' },
          },
        ],
      },
      {
        path: 'system',
        name: 'System',
        redirect: '/system/user',
        meta: { title: '系统管理', icon: '⚙' },
        children: [
          {
            path: 'user',
            name: 'SystemUser',
            component: () => import('@/views/system/user/index.vue'),
            meta: { title: '用户管理', icon: '◉' },
          },
          {
            path: 'role',
            name: 'SystemRole',
            component: () => import('@/views/system/role/index.vue'),
            meta: { title: '角色管理', icon: '◎' },
          },
        ],
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/404',
    meta: { hidden: true },
  },
]

/**
 * Dynamic routes: to be registered after login based on user roles/permissions.
 * Use router.addRoute() (see router/index.ts) or filter here in the permission store.
 */
export const asyncRoutes: RouteRecordRaw[] = []

// ============================================
// 路由守卫 — 登录验证 + 权限控制
// ============================================

import type { Router } from 'vue-router'
import { getToken } from '@/utils/storage'

const WHITE_LIST = ['/login', '/components']

export function setupRouterGuards(router: Router): void {
  // --- 前置守卫 ---
  router.beforeEach((to, _from, next) => {
    const token = getToken()

    // 白名单页面直接放行
    if (WHITE_LIST.includes(to.path)) {
      if (token && to.path === '/login') {
        next({ path: '/' })
        return
      }
      next()
      return
    }

    // 无 Token 跳转登录
    if (!token) {
      next({ path: '/login', query: { redirect: to.fullPath } })
      return
    }

    next()
  })

  // --- 后置守卫 ---
  router.afterEach((to) => {
    // 设置页面标题
    const title = (to.meta?.title as string) || import.meta.env.VITE_APP_TITLE
    document.title = title
  })
}

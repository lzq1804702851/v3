// ============================================
// 登录模块路由（备用导出，主路由在 router/index.ts）
// ============================================

import type { RouteRecordRaw } from 'vue-router'

const authRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/modules/auth/views/LoginView.vue'),
    meta: { title: '登录' },
  },
]

export default authRoutes

// ============================================
// 首页模块路由（备用导出，主路由在 router/index.ts）
// ============================================

import type { RouteRecordRaw } from 'vue-router'

const homeRoutes: RouteRecordRaw[] = [
  {
    path: '/home',
    name: 'Home',
    component: () => import('@/modules/home/views/HomeView.vue'),
    meta: { title: '首页' },
  },
]

export default homeRoutes

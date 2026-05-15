// ============================================
// 环境配置统一出口
// ============================================

export function getEnvConfig() {
  return {
    env: import.meta.env.VITE_APP_ENV,
    title: import.meta.env.VITE_APP_TITLE,
    baseAPI: import.meta.env.VITE_APP_BASE_API,
    baseURL: import.meta.env.VITE_APP_BASE_URL,
    wsURL: import.meta.env.VITE_APP_WS_URL,
  }
}

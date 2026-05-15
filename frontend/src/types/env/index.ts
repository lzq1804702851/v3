// ============================================
// 环境变量类型声明
// ============================================

/** 环境变量接口 — 与 .env.* 文件中的变量一一对应 */
export interface ViteEnv {
  VITE_APP_ENV: 'development' | 'staging' | 'production'
  VITE_APP_TITLE: string
  VITE_APP_BASE_API: string
  VITE_APP_BASE_URL: string
  VITE_APP_WS_URL: string
}

/** 扩展 ImportMetaEnv，让 import.meta.env 获得类型提示 */
interface ImportMetaEnvExt extends ImportMetaEnv {
  readonly VITE_APP_ENV: ViteEnv['VITE_APP_ENV']
  readonly VITE_APP_TITLE: string
  readonly VITE_APP_BASE_API: string
  readonly VITE_APP_BASE_URL: string
  readonly VITE_APP_WS_URL: string
}

/** 扩展 ImportMeta，使 import.meta.env 指向增强后的类型 */
declare module 'vue' {
  interface ImportMeta {
    env: ImportMetaEnvExt
  }
}

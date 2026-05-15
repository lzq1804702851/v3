// ============================================
// 登录模块类型定义
// ============================================

export interface LoginForm {
  username: string
  password: string
  remember?: boolean
}

export interface LoginRules {
  username: Array<{ required: boolean; message: string; trigger: string }>
  password: Array<{ required: boolean; message: string; trigger: string }>
}

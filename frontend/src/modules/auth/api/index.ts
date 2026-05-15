// ============================================
// 登录模块 API
// ============================================

import { post } from '@/utils/request'
import type { LoginParams, LoginResult, UserInfo } from '@/types/api'

/** 登录 */
export function loginApi(data: LoginParams) {
  return post<LoginResult>('/auth/login', data)
}

/** 获取当前用户信息 */
export function getUserInfoApi() {
  return post<UserInfo>('/auth/userinfo')
}

/** 刷新 Token */
export function refreshTokenApi(refreshToken: string) {
  return post<{ token: string }>('/auth/refresh', { refreshToken })
}

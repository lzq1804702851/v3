// ============================================
// 用户状态管理
// ============================================

import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { UserInfo } from '@/types/api'
import { getToken, setToken, removeToken, setRefreshToken, removeRefreshToken, getUserInfo as getStoredUserInfo, setUserInfo as storeUserInfo, clearAuth } from '@/utils/storage'
import { post } from '@/utils/request'
import type { LoginParams, LoginResult } from '@/types/api'

export const useUserStore = defineStore('user', () => {
  const token = ref<string | null>(getToken())
  const userInfo = ref<UserInfo | null>(getStoredUserInfo<UserInfo>())
  const isLoggedIn = ref(!!getToken())

  /** 登录 */
  async function login(params: LoginParams): Promise<void> {
    const result = await post<LoginResult>('/auth/login', params)
    token.value = result.token
    userInfo.value = result.userInfo
    isLoggedIn.value = true
    setToken(result.token)
    setRefreshToken(result.refreshToken)
    storeUserInfo(result.userInfo)
  }

  /** 登出 */
  function logout(): void {
    token.value = null
    userInfo.value = null
    isLoggedIn.value = false
    clearAuth()
  }

  /** 获取用户信息（刷新） */
  async function fetchUserInfo(): Promise<void> {
    const info = await post<UserInfo>('/auth/userinfo')
    userInfo.value = info
    storeUserInfo(info)
  }

  return {
    token,
    userInfo,
    isLoggedIn,
    login,
    logout,
    fetchUserInfo,
  }
})

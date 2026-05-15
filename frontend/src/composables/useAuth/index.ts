// ============================================
// 认证 Composable
// ============================================

import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

export function useAuth() {
  const router = useRouter()
  const userStore = useUserStore()

  const isLoggedIn = computed(() => userStore.isLoggedIn)
  const userInfo = computed(() => userStore.userInfo)

  /** 登录 */
  async function login(username: string, password: string) {
    await userStore.login({ username, password })
    const redirect = (router.currentRoute.value.query.redirect as string) || '/'
    router.push(redirect)
  }

  /** 登出 */
  function logout() {
    userStore.logout()
    router.push('/login')
  }

  return {
    isLoggedIn,
    userInfo,
    login,
    logout,
  }
}

// ============================================
// Axios 请求封装
// ============================================

import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios'
import { getToken, setToken, removeToken, getRefreshToken, clearAuth } from '../storage'
import type { ApiResponse } from '@/types/api'

/** 后端接口基础地址 */
const BASE_URL = import.meta.env.VITE_APP_BASE_API

/** 创建 Axios 实例 */
const service: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// -------- 请求拦截器 --------
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getToken()
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

// -------- 响应拦截器 --------
let isRefreshing = false
let refreshRetryCount = 0
const MAX_REFRESH_RETRIES = 1
let pendingRequests: Array<(token: string) => void> = []

service.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    const { code, data, message } = response.data

    if (code === 200 || code === 0) {
      return data as unknown as AxiosResponse
    }

    // Token 过期，尝试刷新
    if (code === 401) {
      if (refreshRetryCount >= MAX_REFRESH_RETRIES) {
        clearAuth()
        window.location.href = '/login'
        return Promise.reject(new Error('Token 刷新次数已达上限'))
      }
      return handleTokenRefresh(response.config)
    }

    return Promise.reject(new Error(message || '请求失败'))
  },
  (error) => {
    const status = error.response?.status
    const messages: Record<number, string> = {
      400: '请求参数错误',
      401: '未授权，请重新登录',
      403: '拒绝访问',
      404: '资源不存在',
      500: '服务器内部错误',
    }
    const msg = messages[status] || `请求异常: ${error.message}`

    if (status === 401) {
      clearAuth()
      window.location.href = '/login'
    }

    return Promise.reject(new Error(msg))
  },
)

/** Token 刷新处理 */
async function handleTokenRefresh(config: AxiosRequestConfig): Promise<unknown> {
  const refreshToken = getRefreshToken()
  if (!refreshToken) {
    clearAuth()
    window.location.href = '/login'
    return Promise.reject(new Error('登录已过期'))
  }

  if (!isRefreshing) {
    isRefreshing = true
    refreshRetryCount++
    try {
      const { data } = await axios.post<ApiResponse<{ token: string }>>(`${BASE_URL}/auth/refresh`, {
        refreshToken,
      })
      const newToken = data.data.token
      setToken(newToken)
      refreshRetryCount = 0
      pendingRequests.forEach((cb) => cb(newToken))
      pendingRequests = []
      return service(config)
    } catch {
      refreshRetryCount = 0
      clearAuth()
      window.location.href = '/login'
      return Promise.reject(new Error('Token 刷新失败'))
    } finally {
      isRefreshing = false
    }
  }

  return new Promise((resolve) => {
    pendingRequests.push((token: string) => {
      if (config.headers) {
        config.headers.Authorization = `Bearer ${token}`
      }
      resolve(service(config))
    })
  })
}

// -------- 导出请求方法 --------

/** GET 请求 */
export function get<T = unknown>(url: string, params?: Record<string, unknown>, config?: AxiosRequestConfig): Promise<T> {
  return service.get(url, { params, ...config }) as unknown as Promise<T>
}

/** POST 请求 */
export function post<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
  return service.post(url, data, config) as unknown as Promise<T>
}

/** PUT 请求 */
export function put<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
  return service.put(url, data, config) as unknown as Promise<T>
}

/** DELETE 请求 */
export function del<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T> {
  return service.delete(url, config) as unknown as Promise<T>
}

export default service

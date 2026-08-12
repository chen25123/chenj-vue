import axios from 'axios'
import type {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  InternalAxiosRequestConfig,
} from 'axios'

import type { ApiResponse } from '@/types/api'
import { getToken } from '@/utils/auth'
import { showError } from '@/utils/feedback'

const service: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 15000,
})

// Request interceptor: attach the auth token.
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getToken()
    if (token) {
      config.headers.Authorization = 'Bearer ' + token
    }
    return config
  },
  (error: AxiosError) => Promise.reject(error),
)

// Response interceptor: unwrap the business envelope and unify error handling.
service.interceptors.response.use(
  (response) => {
    // Pass through binary responses.
    const responseType = response.config.responseType
    if (responseType === 'blob' || responseType === 'arraybuffer') {
      return response
    }

    const body = response.data

    // Envelope style: { code, message, data }.
    if (body !== null && typeof body === 'object' && typeof body.code === 'number') {
      const res = body as ApiResponse<unknown>

      // Business code 0 means success; customize it to match your backend.
      if (res.code !== 0) {
        showError(res.message || '请求失败，请稍后重试')
        return Promise.reject(new Error(res.message || 'Business error'))
      }

      // Unwrap: callers receive res.data directly.
      return res.data as never
    }

    // Plain style: return the raw response body directly (e.g. third-party APIs).
    return body as never
  },
  (error: AxiosError<ApiResponse>) => {
    if (error.response) {
      const status = error.response.status
      const data = error.response.data

      if (status === 401) {
        showError('登录状态已失效，请重新登录')
        // TODO: remove token & redirect to /login
      } else {
        showError(data?.message || '请求失败（' + status + '）')
      }
    } else {
      showError('网络异常，请检查网络连接')
    }
    return Promise.reject(error)
  },
)

/** Typed request wrapper: resolves with the unwrapped business data. */
export function request<T = unknown>(config: AxiosRequestConfig): Promise<T> {
  return service.request(config) as unknown as Promise<T>
}

export default service

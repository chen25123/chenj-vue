import { request } from '@/utils/request'
import type { PageResult } from '@/types/api'

export interface LoginParams {
  username: string
  password: string
}

export interface LoginResult {
  token: string
}

export interface UserInfo {
  id: string
  username: string
  nickname?: string
  avatar?: string
}

export interface UserQuery {
  page?: number
  pageSize?: number
  keyword?: string
}

/** Login and get a token. */
export function loginApi(data: LoginParams) {
  return request<LoginResult>({ url: '/auth/login', method: 'post', data })
}

/** Get the current user profile. */
export function getUserInfoApi() {
  return request<UserInfo>({ url: '/auth/me', method: 'get' })
}

/** Get a paginated user list. */
export function getUserListApi(params: UserQuery) {
  return request<PageResult<UserInfo>>({ url: '/users', method: 'get', params })
}

/** Unified backend response envelope */
export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T
}

/** Paginated list result */
export interface PageResult<T = unknown> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

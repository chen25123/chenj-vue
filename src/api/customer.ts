import { request } from '@/utils/request'

export interface CustomerOption {
  id: number
  code: string
  name: string
}

/** Get customer options for dropdowns (raw array response). */
export function getCustomerNameListApi() {
  return request<CustomerOption[]>({ url: '/customer/nameList', method: 'get', baseURL: '/' })
}

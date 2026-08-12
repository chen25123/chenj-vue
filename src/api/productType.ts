import { request } from '@/utils/request'

export interface ProductTypeOption {
  id: number
  code: string
  name: string
}

export interface ProductTypeItem {
  id: number
  categoryCode: string | null
  name: string
  sort: number
  status?: number
}

/** Save payload: id is required for update, omit for create. */
export interface ProductTypeSaveParams {
  id?: number
  categoryCode: string
  name: string
  sort: number
  status: number
}

/** Get product type options for dropdowns (raw array response). */
export function getProductTypeNameListApi() {
  return request<ProductTypeOption[]>({ url: '/productType/nameList', method: 'get', baseURL: '/' })
}

/** Get the product type list; supports an optional server-side name filter. */
export function getProductTypeListApi(params?: { name?: string }) {
  return request<ProductTypeItem[]>({ url: '/productType/list', method: 'get', baseURL: '/', params })
}

/** Create or update a product type. */
export function saveProductTypeApi(data: ProductTypeSaveParams) {
  return request<unknown>({ url: '/productType/save', method: 'post', baseURL: '/', data })
}

/** Delete a product type by id. */
export function deleteProductTypeApi(id: number) {
  return request<unknown>({ url: '/productType/delete', method: 'get', baseURL: '/', params: { id } })
}

import { request } from '@/utils/request'

/** Search conditions for the sales order list. */
export interface SalesOrderQuery {
  orderNo?: string
  /** Customer name, fuzzy matched against customer.name. */
  customerName?: string
  status?: number
  /** Start of the order create-time range, e.g. '2026-08-01 00:00:00'. */
  startTime?: string
  /** End of the order create-time range, e.g. '2026-08-31 23:59:59'. */
  endTime?: string
}

/** Sales order header row (backend: sales_order LEFT JOIN customer). */
export interface SalesOrderRecord {
  id: number
  orderNo: string
  customerId: number
  /** Joined from customer table. */
  customerName?: string
  customerCode?: string
  region?: string
  totalAmount: number
  discountAmount: number
  payAmount: number
  /** 0待付款 1已付款 2已发货 3已签收 4已完成 5已取消 */
  status: number
  payTime: string | null
  remark: string
  createTime: string
  creator?: string
  /** Order items, returned inside each list row by the backend. */
  items: SalesOrderItem[]
}

/** Sales order item (product snapshot at order time). */
export interface SalesOrderItem {
  id: number
  orderId: number
  productId: number
  productName: string
  quantity: number
  price: number
  amount: number
}

/** Get the sales order list (backend: multi-table join query). */
export function getSalesOrderListApi(params: SalesOrderQuery) {
  return request<SalesOrderRecord[]>({ url: '/order/queryList', method: 'post', baseURL: '/', data: params })
}


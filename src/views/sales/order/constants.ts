export interface OrderStatusOption {
  value: number
  label: string
  color: string
}

/** Sales order status: 0待付款 1已付款 2已发货 3已签收 4已完成 5已取消. */
export const ORDER_STATUS_OPTIONS: OrderStatusOption[] = [
  { value: 0, label: '待付款', color: 'orange' },
  { value: 1, label: '已付款', color: 'blue' },
  { value: 2, label: '已发货', color: 'cyan' },
  { value: 3, label: '已签收', color: 'green' },
  { value: 4, label: '已完成', color: 'success' },
  { value: 5, label: '已取消', color: 'default' },
]

export function getOrderStatusOption(status?: number) {
  return ORDER_STATUS_OPTIONS.find((item) => item.value === status)
}

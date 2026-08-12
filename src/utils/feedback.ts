import { message } from 'ant-design-vue'

/** Unified user feedback layer (antd message toasts). */
export function showError(text: string) {
  message.error(text)
}

export function showSuccess(text: string) {
  message.success(text)
}

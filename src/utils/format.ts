/** Format a number as CNY currency, e.g. 853 -> ¥853.00. */
export function formatMoney(value?: number | null): string {
  if (value === undefined || value === null || Number.isNaN(value)) return '-'
  return '¥' +
    Number(value).toLocaleString('zh-CN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
}

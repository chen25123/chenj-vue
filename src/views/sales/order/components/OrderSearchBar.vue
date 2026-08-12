<script setup lang="ts">
import { computed } from 'vue'
import { Button, Form, FormItem, Input, RangePicker, Select, Space } from 'ant-design-vue'
import dayjs from 'dayjs'
import type { Dayjs } from 'dayjs'

import { ORDER_STATUS_OPTIONS } from '../constants'

const props = defineProps<{
  orderNo: string
  customerName: string
  status?: number
  startTime?: string
  endTime?: string
}>()

const emit = defineEmits<{
  (e: 'update:orderNo', value: string): void
  (e: 'update:customerName', value: string): void
  (e: 'update:status', value?: number): void
  (e: 'update:startTime', value: string): void
  (e: 'update:endTime', value: string): void
  (e: 'search'): void
  (e: 'reset'): void
}>()

const statusSelectOptions = computed(() =>
  ORDER_STATUS_OPTIONS.map((item) => ({ value: item.value, label: item.label })),
)

const rangeValue = computed<[Dayjs, Dayjs] | undefined>(() => {
  const start = props.startTime ? dayjs(props.startTime) : null
  const end = props.endTime ? dayjs(props.endTime) : null
  if (!start || !end) return undefined
  return [start, end]
})

function handleStatusChange(value: unknown) {
  emit('update:status', typeof value === 'number' ? value : undefined)
}

function handleRangeChange(value: [string, string] | [Dayjs, Dayjs] | null) {
  if (!value) {
    emit('update:startTime', '')
    emit('update:endTime', '')
    return
  }
  const [start, end] = value
  const startStr = typeof start === 'string' ? start : start?.format('YYYY-MM-DD')
  const endStr = typeof end === 'string' ? end : end?.format('YYYY-MM-DD')
  emit('update:startTime', startStr ? startStr + ' 00:00:00' : '')
  emit('update:endTime', endStr ? endStr + ' 23:59:59' : '')
}
</script>

<template>
  <Form class="order-search-bar" layout="inline" @submit.prevent="emit('search')">
    <FormItem label="订单号">
      <Input
        :value="orderNo"
        placeholder="请输入订单号"
        allow-clear
        style="width: 200px"
        @update:value="emit('update:orderNo', $event)"
        @press-enter="emit('search')"
      />
    </FormItem>
    <FormItem label="客户名称">
      <Input
        :value="customerName"
        placeholder="请输入客户名称"
        allow-clear
        style="width: 180px"
        @update:value="emit('update:customerName', $event)"
        @press-enter="emit('search')"
      />
    </FormItem>
    <FormItem label="状态">
      <Select
        :value="status"
        :options="statusSelectOptions"
        placeholder="请选择状态"
        allow-clear
        style="width: 130px"
        @update:value="handleStatusChange"
      />
    </FormItem>
    <FormItem label="下单时间">
      <RangePicker
        :value="rangeValue"
        :placeholder="['开始日期', '结束日期']"
        style="width: 240px"
        @change="handleRangeChange"
      />
    </FormItem>
    <FormItem>
      <Space>
        <Button type="primary" @click="emit('search')">查询</Button>
        <Button @click="emit('reset')">重置</Button>
      </Space>
    </FormItem>
  </Form>
</template>

<style scoped lang="scss">
.order-search-bar {
  margin-bottom: $spacing-md;
}
</style>

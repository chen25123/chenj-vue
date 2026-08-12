<script setup lang="ts">
import { computed } from 'vue'
import { Divider, Drawer, Form, FormItem, Table, Tag } from 'ant-design-vue'
import type { TableColumnsType } from 'ant-design-vue'

import type { SalesOrderRecord } from '@/api/salesOrder'
import { formatMoney } from '@/utils/format'
import { getOrderStatusOption } from '../constants'

const props = defineProps<{
  open: boolean
  record: SalesOrderRecord | null
}>()

const emit = defineEmits<{
  (e: 'update:open', value: boolean): void
}>()

const statusOption = computed(() => getOrderStatusOption(props.record?.status))

const itemColumns: TableColumnsType = [
  { title: '产品名称', dataIndex: 'productName', minWidth: 200 },
  { title: '数量', dataIndex: 'quantity', width: 90, align: 'right' },
  {
    title: '成交单价',
    dataIndex: 'price',
    width: 130,
    align: 'right',
    customRender: ({ text }) => formatMoney(text as number),
  },
  {
    title: '小计',
    dataIndex: 'amount',
    width: 130,
    align: 'right',
    customRender: ({ text }) => formatMoney(text as number),
  },
]
</script>

<template>
  <Drawer
    :open="open"
    title="订单详情"
    width="560"
    :mask-closable="false"
    @close="emit('update:open', false)"
  >
    <template v-if="record">
      <Form class="order-detail__form" :label-col="{ span: 6 }" :wrapper-col="{ span: 16 }">
        <FormItem label="订单号">{{ record.orderNo }}</FormItem>
        <FormItem label="客户">{{ record.customerName || '-' }}</FormItem>
        <FormItem label="状态">
          <Tag v-if="statusOption" :color="statusOption.color">{{ statusOption.label }}</Tag>
          <span v-else>-</span>
        </FormItem>
        <FormItem label="商品总价">{{ formatMoney(record.totalAmount) }}</FormItem>
        <FormItem label="实付金额">
          <span class="order-detail__pay-amount">{{ formatMoney(record.payAmount) }}</span>
        </FormItem>
        <FormItem label="下单时间">{{ record.createTime }}</FormItem>
      </Form>

      <Divider orientation="left">商品明细</Divider>
      <Table
        :columns="itemColumns"
        :data-source="record.items ?? []"
        :pagination="false"
        row-key="id"
        size="middle"
      />
    </template>
  </Drawer>
</template>

<style scoped lang="scss">
.order-detail {
  &__pay-amount {
    color: $danger-color;
    font-weight: 600;
  }
}
</style>

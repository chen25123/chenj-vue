<script setup lang="ts">
import { h } from 'vue'
import { Button, Table, Tag } from 'ant-design-vue'
import type { TableColumnsType } from 'ant-design-vue'

import type { SalesOrderRecord } from '@/api/salesOrder'
import { formatMoney } from '@/utils/format'
import { getOrderStatusOption } from '../constants'

defineProps<{
  dataSource: SalesOrderRecord[]
  loading: boolean
}>()

const emit = defineEmits<{
  (e: 'view', record: SalesOrderRecord): void
}>()

const columns: TableColumnsType = [
  {
    title: '订单号',
    dataIndex: 'orderNo',
    width: 170,
    customRender: ({ text, record }) =>
      h(
        Button,
        {
          type: 'link',
          size: 'small',
          onClick: () => emit('view', record as SalesOrderRecord),
        },
        () => (text as string) || '-',
      ),
  },
  {
    title: '客户',
    dataIndex: 'customerName',
    minWidth: 160,
    customRender: ({ text }) => text || '-',
  },
  {
    title: '商品总价',
    dataIndex: 'totalAmount',
    width: 120,
    align: 'right',
    customRender: ({ text }) => formatMoney(text as number),
  },
  {
    title: '优惠金额',
    dataIndex: 'discountAmount',
    width: 120,
    align: 'right',
    customRender: ({ text }) => formatMoney(text as number),
  },
  {
    title: '实付金额',
    dataIndex: 'payAmount',
    width: 120,
    align: 'right',
    customRender: ({ text }) => formatMoney(text as number),
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 90,
    customRender: ({ text }) => {
      const option = getOrderStatusOption(text as number)
      if (!option) return h(Tag, {}, () => '-')
      return h(Tag, { color: option.color }, () => option.label)
    },
  },
  { title: '下单时间', dataIndex: 'createTime', width: 170 },
]
</script>

<template>
  <Table
    :columns="columns"
    :data-source="dataSource"
    :loading="loading"
    :pagination="false"
    :scroll="{ x: 980 }"
    row-key="id"
    size="middle"
  />
</template>

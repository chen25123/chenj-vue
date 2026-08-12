<script setup lang="ts">
import { h } from 'vue'
import { Button, Popconfirm, Space, Table, Tag } from 'ant-design-vue'
import type { TableColumnsType } from 'ant-design-vue'

import type { ProductTypeItem } from '@/api/productType'

/** Row with the display code resolved (falls back to the option code map). */
export interface CategoryTableRow extends ProductTypeItem {
  code: string
}

defineProps<{
  dataSource: CategoryTableRow[]
  loading: boolean
}>()

const emit = defineEmits<{
  (e: 'edit', record: CategoryTableRow): void
  (e: 'delete', record: CategoryTableRow): void
}>()

const columns: TableColumnsType = [
  { title: 'ID', dataIndex: 'id', width: 80 },
  { title: '分类编码', dataIndex: 'code', width: 160 },
  { title: '分类名称', dataIndex: 'name' },
  { title: '排序', dataIndex: 'sort', width: 100 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 90,
    customRender: ({ text }: { text?: number }) => {
      if (text === undefined || text === null) {
        return h(Tag, {}, () => '-')
      }
      const enabled = text === 1
      return h(Tag, { color: enabled ? 'success' : 'error' }, () => (enabled ? '启用' : '停用'))
    },
  },
  { title: '操作', key: 'action', width: 140 },
]
</script>

<template>
  <Table
    :columns="columns"
    :data-source="dataSource"
    :loading="loading"
    :pagination="false"
    row-key="id"
    size="middle"
  >
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'action'">
        <Space :size="4">
          <Button type="link" size="small" @click="emit('edit', record as CategoryTableRow)">编辑</Button>
          <Popconfirm
            title="确定要删除该分类吗？"
            ok-text="删除"
            cancel-text="取消"
            :ok-button-props="{ danger: true }"
            @confirm="emit('delete', record as CategoryTableRow)"
          >
            <Button type="link" size="small" danger>删除</Button>
          </Popconfirm>
        </Space>
      </template>
    </template>
  </Table>
</template>

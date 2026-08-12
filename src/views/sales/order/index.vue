<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { Card } from 'ant-design-vue'

import { getSalesOrderListApi, type SalesOrderRecord } from '@/api/salesOrder'

import OrderSearchBar from './components/OrderSearchBar.vue'
import OrderTable from './components/OrderTable.vue'
import OrderDetailDrawer from './components/OrderDetailDrawer.vue'

const loading = ref(false)
const list = ref<SalesOrderRecord[]>([])

const query = reactive({
  orderNo: '',
  customerName: '',
  status: undefined as number | undefined,
  startTime: '',
  endTime: '',
})

const detail = reactive<{
  open: boolean
  record: SalesOrderRecord | null
}>({
  open: false,
  record: null,
})

async function loadList() {
  loading.value = true
  try {
    list.value = await getSalesOrderListApi({
      orderNo: query.orderNo.trim() || undefined,
      customerName: query.customerName.trim() || undefined,
      status: query.status,
      startTime: query.startTime || undefined,
      endTime: query.endTime || undefined,
    })
  } catch {
    // Error feedback is handled by the request layer.
  } finally {
    loading.value = false
  }
}

function handleSearch() {
  loadList()
}

function handleReset() {
  query.orderNo = ''
  query.customerName = ''
  query.status = undefined
  query.startTime = ''
  query.endTime = ''
  loadList()
}

function handleView(record: SalesOrderRecord) {
  detail.record = record
  detail.open = true
}

onMounted(() => {
  loadList()
})
</script>

<template>
  <Card title="销售订单管理" class="order-page">
    <OrderSearchBar
      v-model:order-no="query.orderNo"
      v-model:customer-name="query.customerName"
      v-model:status="query.status"
      v-model:start-time="query.startTime"
      v-model:end-time="query.endTime"
      @search="handleSearch"
      @reset="handleReset"
    />

    <OrderTable :data-source="list" :loading="loading" @view="handleView" />

    <OrderDetailDrawer v-model:open="detail.open" :record="detail.record" />
  </Card>
</template>

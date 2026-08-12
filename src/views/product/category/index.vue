<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { Button, Card } from 'ant-design-vue'

import {
  deleteProductTypeApi,
  getProductTypeListApi,
  getProductTypeNameListApi,
  saveProductTypeApi,
  type ProductTypeItem,
  type ProductTypeOption,
  type ProductTypeSaveParams,
} from '@/api/productType'
import { showSuccess } from '@/utils/feedback'

import CategorySearchBar from './components/CategorySearchBar.vue'
import CategoryTable, { type CategoryTableRow } from './components/CategoryTable.vue'
import CategoryFormModal, { type CategoryFormMode } from './components/CategoryFormModal.vue'

const loading = ref(false)
const submitting = ref(false)
const list = ref<ProductTypeItem[]>([])
const typeOptions = ref<ProductTypeOption[]>([])

const query = reactive<{ name: string; typeId?: number }>({
  name: '',
  typeId: undefined,
})

const modal = reactive<{
  visible: boolean
  mode: CategoryFormMode
  record: ProductTypeItem | null
}>({
  visible: false,
  mode: 'create',
  record: null,
})

const codeMap = computed(() => new Map(typeOptions.value.map((item) => [item.id, item.code])))

const tableData = computed<CategoryTableRow[]>(() =>
  list.value
    .filter((item) => (query.typeId === undefined ? true : item.id === query.typeId))
    .map((item) => ({
      ...item,
      code: item.categoryCode ?? codeMap.value.get(item.id) ?? '-',
    })),
)

async function loadList(name?: string) {
  loading.value = true
  try {
    list.value = await getProductTypeListApi(name ? { name } : undefined)
  } catch {
    // Error feedback is handled by the request layer.
  } finally {
    loading.value = false
  }
}

async function loadOptions() {
  try {
    typeOptions.value = await getProductTypeNameListApi()
  } catch {
    // Error feedback is handled by the request layer.
  }
}

function handleSearch() {
  loadList(query.name.trim())
}

function handleReset() {
  query.name = ''
  query.typeId = undefined
  loadList()
}

function handleCreate() {
  modal.mode = 'create'
  modal.record = null
  modal.visible = true
}

function handleEdit(record: CategoryTableRow) {
  modal.mode = 'edit'
  modal.record = record
  modal.visible = true
}

async function handleDelete(record: CategoryTableRow) {
  try {
    await deleteProductTypeApi(record.id)
    showSuccess('删除成功')
    await loadList()
  } catch {
    // Error feedback is handled by the request layer.
  }
}

async function handleSave(payload: ProductTypeSaveParams) {
  submitting.value = true
  try {
    await saveProductTypeApi(payload)
    showSuccess(modal.mode === 'edit' ? '修改成功' : '新增成功')
    modal.visible = false
    await loadList()
  } catch {
    // Error feedback is handled by the request layer.
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  loadOptions()
  loadList()
})
</script>

<template>
  <Card title="产品类型管理" class="product-type-page">
    <CategorySearchBar
      v-model:name="query.name"
      v-model:type-id="query.typeId"
      :type-options="typeOptions"
      @search="handleSearch"
      @reset="handleReset"
    />

    <div class="product-type-page__toolbar">
      <Button type="primary" @click="handleCreate">新增类型</Button>
    </div>

    <CategoryTable :data-source="tableData" :loading="loading" @edit="handleEdit" @delete="handleDelete" />

    <CategoryFormModal
      v-model:open="modal.visible"
      :mode="modal.mode"
      :record="modal.record"
      :submitting="submitting"
      @save="handleSave"
    />
  </Card>
</template>

<style scoped lang="scss">
.product-type-page {
  &__toolbar {
    display: flex;
    justify-content: flex-end;
    margin-bottom: $spacing-md;
  }
}
</style>

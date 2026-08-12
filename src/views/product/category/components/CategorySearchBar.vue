<script setup lang="ts">
import { computed } from 'vue'
import { Button, Form, FormItem, Input, Select, Space } from 'ant-design-vue'

import type { ProductTypeOption } from '@/api/productType'

const props = defineProps<{
  name: string
  typeId?: number
  typeOptions: ProductTypeOption[]
}>()

const emit = defineEmits<{
  (e: 'update:name', value: string): void
  (e: 'update:typeId', value?: number): void
  (e: 'search'): void
  (e: 'reset'): void
}>()

const selectOptions = computed(() =>
  props.typeOptions.map((item) => ({ value: item.id, label: item.name })),
)

function handleTypeChange(value: unknown) {
  emit('update:typeId', typeof value === 'number' ? value : undefined)
}
</script>

<template>
  <Form class="category-search-bar" layout="inline" @submit.prevent="emit('search')">
    <FormItem label="名称">
      <Input
        :value="name"
        placeholder="请输入分类名称"
        allow-clear
        style="width: 220px"
        @update:value="emit('update:name', $event)"
        @press-enter="emit('search')"
      />
    </FormItem>
    <FormItem label="类型">
      <Select
        :value="typeId"
        :options="selectOptions"
        placeholder="请选择类型"
        allow-clear
        style="width: 180px"
        @update:value="handleTypeChange"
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
.category-search-bar {
  margin-bottom: $spacing-md;
}
</style>

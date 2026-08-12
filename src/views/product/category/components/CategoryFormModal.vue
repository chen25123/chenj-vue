<script setup lang="ts">
import { nextTick, reactive, ref, watch } from 'vue'
import { Form, FormItem, Input, InputNumber, Modal, Radio, RadioGroup } from 'ant-design-vue'
import type { FormInstance } from 'ant-design-vue'
import type { RuleObject } from 'ant-design-vue/es/form'

import type { ProductTypeItem, ProductTypeSaveParams } from '@/api/productType'

export type CategoryFormMode = 'create' | 'edit'

const props = defineProps<{
  open: boolean
  mode: CategoryFormMode
  record: ProductTypeItem | null
  submitting: boolean
}>()

const emit = defineEmits<{
  (e: 'update:open', value: boolean): void
  (e: 'save', payload: ProductTypeSaveParams): void
}>()

const formRef = ref<FormInstance>()
const formState = reactive({
  categoryCode: '',
  name: '',
  sort: 0,
  status: 1,
})

const rules: Record<string, RuleObject[]> = {
  categoryCode: [
    { required: true, message: '请输入分类编码', trigger: 'blur' },
    { max: 32, message: '分类编码不能超过 32 个字符', trigger: 'blur' },
  ],
  name: [
    { required: true, message: '请输入分类名称', trigger: 'blur' },
    { max: 50, message: '分类名称不能超过 50 个字符', trigger: 'blur' },
  ],
  sort: [{ required: true, message: '请输入排序值', trigger: 'blur' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
}

watch(
  () => props.open,
  (visible) => {
    if (!visible) return

    if (props.mode === 'edit' && props.record) {
      formState.categoryCode = props.record.categoryCode ?? ''
      formState.name = props.record.name
      formState.sort = props.record.sort ?? 0
      formState.status = props.record.status ?? 1
    } else {
      formState.categoryCode = ''
      formState.name = ''
      formState.sort = 0
      formState.status = 1
    }

    nextTick(() => formRef.value?.clearValidate())
  },
)

function handleCancel() {
  emit('update:open', false)
}

async function handleSubmit() {
  try {
    await formRef.value?.validate()
  } catch {
    // Validation failed, antd renders the field errors.
    return
  }

  emit('save', {
    ...(props.mode === 'edit' && props.record?.id != null ? { id: props.record.id } : {}),
    categoryCode: formState.categoryCode.trim(),
    name: formState.name.trim(),
    sort: formState.sort ?? 0,
    status: formState.status,
  })
}
</script>

<template>
  <Modal
    :open="open"
    :title="mode === 'edit' ? '编辑产品类型' : '新增产品类型'"
    :confirm-loading="submitting"
    :mask-closable="false"
    @cancel="handleCancel"
    @ok="handleSubmit"
  >
    <Form
      ref="formRef"
      :model="formState"
      :rules="rules"
      :label-col="{ span: 5 }"
      :wrapper-col="{ span: 17 }"
    >
      <FormItem label="分类编码" name="categoryCode">
        <Input
          v-model:value="formState.categoryCode"
          placeholder="请输入分类编码，如 SHOE-01"
          :maxlength="32"
        />
      </FormItem>
      <FormItem label="分类名称" name="name">
        <Input v-model:value="formState.name" placeholder="请输入分类名称" :maxlength="50" />
      </FormItem>
      <FormItem label="排序" name="sort">
        <InputNumber v-model:value="formState.sort" :min="0" :precision="0" style="width: 200px" />
      </FormItem>
      <FormItem label="状态" name="status">
        <RadioGroup v-model:value="formState.status">
          <Radio :value="1">启用</Radio>
          <Radio :value="0">停用</Radio>
        </RadioGroup>
      </FormItem>
    </Form>
  </Modal>
</template>

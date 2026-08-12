<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    description?: string
  }>(),
  { description: '页面内容待接入业务功能。' },
)
</script>

<template>
  <section class="page-placeholder">
    <div class="page-placeholder__card">
      <div class="page-placeholder__badge">待开发</div>
      <h2 class="page-placeholder__title">{{ title }}</h2>
      <p class="page-placeholder__desc">{{ description }}</p>
    </div>
  </section>
</template>

<style scoped lang="scss">
.page-placeholder {
  &__card {
    max-width: 560px;
    padding: $spacing-xl;
    background: $card-bg;
    border-radius: $radius-md;
    box-shadow: $shadow-sm;
  }

  &__badge {
    display: inline-block;
    padding: 2px 10px;
    border-radius: $radius-sm;
    background: $warning-color;
    color: #fff;
    font-size: 12px;
  }

  &__title {
    margin: $spacing-md 0 $spacing-sm;
    font-size: 20px;
  }

  &__desc {
    margin: 0;
    color: $text-color-secondary;
    font-size: 14px;
    line-height: 1.6;
  }
}
</style>

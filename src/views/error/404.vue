<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="not-found">
    <h1 class="not-found__code">404</h1>
    <p class="not-found__text">页面不存在</p>
    <button class="not-found__button" type="button" @click="router.push('/')">返回首页</button>
  </div>
</template>

<style scoped lang="scss">
.not-found {
  @include flex-center;
  flex-direction: column;
  min-height: 100vh;
  background: $main-bg;

  &__code {
    margin: 0;
    font-size: 80px;
    color: $primary-color;
  }

  &__text {
    margin: $spacing-sm 0 $spacing-lg;
    font-size: 16px;
    color: $text-color-secondary;
  }

  &__button {
    padding: 8px 20px;
    border: none;
    border-radius: $radius-sm;
    background: $primary-color;
    color: #fff;
    cursor: pointer;
  }
}
</style>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import { useUserStore } from '@/stores/user'
import { showError } from '@/utils/feedback'

const router = useRouter()
const userStore = useUserStore()

const username = ref('')
const password = ref('')
const loading = ref(false)

async function handleLogin() {
  if (!username.value || !password.value) {
    showError('请输入用户名和密码')
    return
  }

  loading.value = true
  try {
    await userStore.login({ username: username.value, password: password.value })
    router.push('/')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login">
    <form class="login__card" @submit.prevent="handleLogin">
      <h1 class="login__title">SaaS Admin</h1>

      <label class="login__field">
        <span>用户名</span>
        <input v-model="username" type="text" placeholder="请输入用户名" />
      </label>

      <label class="login__field">
        <span>密码</span>
        <input v-model="password" type="password" placeholder="请输入密码" />
      </label>

      <button class="login__submit" type="submit" :disabled="loading">
        {{ loading ? '...' : '登录' }}
      </button>
    </form>
  </div>
</template>

<style scoped lang="scss">
.login {
  @include flex-center;
  min-height: 100vh;
  background: $main-bg;

  &__card {
    width: 360px;
    padding: $spacing-xl;
    background: $card-bg;
    border-radius: $radius-md;
    box-shadow: $shadow-md;
  }

  &__title {
    margin: 0 0 $spacing-lg;
    text-align: center;
    font-size: 24px;
  }

  &__field {
    display: block;
    margin-bottom: $spacing-md;

    span {
      display: block;
      margin-bottom: $spacing-xs;
      font-size: 14px;
      color: $text-color-secondary;
    }

    input {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid $border-color;
      border-radius: $radius-sm;
      font-size: 14px;
      box-sizing: border-box;

      &:focus {
        outline: none;
        border-color: $primary-color;
      }
    }
  }

  &__submit {
    width: 100%;
    padding: 10px;
    border: none;
    border-radius: $radius-sm;
    background: $primary-color;
    color: #fff;
    font-size: 15px;
    cursor: pointer;

    &:hover {
      opacity: 0.9;
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }
}
</style>

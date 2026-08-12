<script setup lang="ts">
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
</script>

<template>
  <header class="app-header">
    <div class="app-header__left">
      <button
        class="app-header__toggle"
        type="button"
        aria-label="toggle sidebar"
        @click="appStore.toggleSidebar()"
      >
        <span class="app-header__toggle-icon">{{ appStore.sidebarCollapsed ? '▶' : '◀' }}</span>
      </button>
      <div class="app-header__logo">SaaS Admin</div>
    </div>

    <div class="app-header__right">
      <span class="app-header__avatar">A</span>
      <span class="app-header__username">管理员</span>
    </div>
  </header>
</template>

<style scoped lang="scss">
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: $header-height;
  padding: 0 $spacing-lg;
  background: $header-bg;
  color: $header-text-color;
  box-shadow: $shadow-sm;
  z-index: $z-header;

  &__left {
    display: flex;
    align-items: center;
    gap: $spacing-md;
  }

  &__toggle {
    @include flex-center;
    width: 32px;
    height: 32px;
    border: none;
    border-radius: $radius-sm;
    background: transparent;
    color: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover {
      background: rgba(255, 255, 255, 0.12);
    }
  }

  &__logo {
    font-size: 18px;
    font-weight: 600;
    letter-spacing: 0.5px;
  }

  &__right {
    display: flex;
    align-items: center;
    gap: $spacing-sm;
  }

  &__avatar {
    @include flex-center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: $primary-color;
    color: #fff;
    font-size: 14px;
    font-weight: 600;
  }

  &__username {
    font-size: 14px;
  }
}
</style>

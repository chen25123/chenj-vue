<script setup lang="ts">
import { computed } from 'vue'

import { useAppStore } from '@/stores/app'
import { usePermissionStore } from '@/stores/permission'

import MenuTreeItem from './MenuTreeItem.vue'

const appStore = useAppStore()
const permissionStore = usePermissionStore()

const menuTree = computed(() => permissionStore.getMenuTree())
</script>

<template>
  <aside class="side-menu" :class="{ 'side-menu--collapsed': appStore.sidebarCollapsed }">
    <nav class="side-menu__nav">
      <MenuTreeItem
        v-for="item in menuTree"
        :key="item.path"
        :item="item"
        :collapsed="appStore.sidebarCollapsed"
        :depth="0"
      />
    </nav>
  </aside>
</template>

<style scoped lang="scss">
.side-menu {
  width: $sidebar-width;
  flex-shrink: 0;
  overflow-x: hidden;
  overflow-y: auto;
  background: $sidebar-bg;
  color: $sidebar-text-color;
  transition: width 0.25s ease;
  @include scrollbar;

  &--collapsed {
    width: $sidebar-width-collapsed;
  }

  &__nav {
    padding: $spacing-sm 0;
  }
}
</style>

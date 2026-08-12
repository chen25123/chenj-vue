<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { findFirstLeaf, type MenuItem } from '@/utils/menu'

const props = withDefaults(
  defineProps<{
    item: MenuItem
    collapsed?: boolean
    depth?: number
  }>(),
  { collapsed: false, depth: 0 },
)

const route = useRoute()
const router = useRouter()

const expanded = ref(false)
const isGroup = computed(() => Boolean(props.item.children?.length))
const isActive = computed(() => route.path === props.item.path)

// Auto expand ancestors when the current route matches a child.
watch(
  () => route.path,
  (currentPath) => {
    if (props.item.children?.some((child) => currentPath.startsWith(child.path))) {
      expanded.value = true
    }
  },
  { immediate: true },
)

function handleClick() {
  // Collapsed mode: navigate to the first leaf under this node.
  if (props.collapsed) {
    router.push(findFirstLeaf(props.item).path)
    return
  }
  if (isGroup.value) {
    expanded.value = !expanded.value
    return
  }
  router.push(props.item.path)
}
</script>

<template>
  <div class="menu-item">
    <button
      class="menu-item__label"
      :class="{ 'menu-item__label--active': isActive }"
      type="button"
      :style="{ '--menu-depth': depth }"
      :title="collapsed ? item.title : undefined"
      @click="handleClick"
    >
      <span v-if="item.icon" class="menu-item__icon">{{ item.icon }}</span>
      <span v-if="!collapsed" class="menu-item__title">{{ item.title }}</span>
      <span
        v-if="!collapsed && isGroup"
        class="menu-item__arrow"
        :class="{ 'menu-item__arrow--expanded': expanded }"
      >▸</span>
    </button>

    <ul v-if="!collapsed && isGroup && expanded" class="menu-item__children">
      <MenuTreeItem
        v-for="child in item.children"
        :key="child.path"
        :item="child"
        :collapsed="false"
        :depth="depth + 1"
      />
    </ul>
  </div>
</template>

<style scoped lang="scss">
.menu-item {
  &__label {
    display: flex;
    align-items: center;
    gap: $spacing-sm;
    width: 100%;
    padding: 10px 12px;
    padding-left: calc(12px + var(--menu-depth) * 16px);
    border: none;
    background: transparent;
    color: $sidebar-text-color;
    font-size: 14px;
    text-align: left;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease;

    &:hover {
      background: $sidebar-hover-bg;
      color: $sidebar-active-text-color;
    }

    &--active {
      background: $sidebar-active-bg;
      color: $sidebar-active-text-color;
    }
  }

  &__icon {
    width: 20px;
    flex-shrink: 0;
    text-align: center;
  }

  &__title {
    flex: 1;
    @include ellipsis;
  }

  &__arrow {
    font-size: 12px;
    transition: transform 0.2s ease;

    &--expanded {
      transform: rotate(90deg);
    }
  }

  &__children {
    margin: 0;
    padding: 0;
    list-style: none;
    background: $sidebar-submenu-bg;
  }
}
</style>

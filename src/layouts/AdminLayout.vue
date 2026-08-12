<script setup lang="ts">
import AppHeader from './components/AppHeader.vue'
import AppMain from './components/AppMain.vue'
import SideMenu from './components/SideMenu.vue'
</script>

<template>
  <div class="admin-layout">
    <AppHeader class="admin-layout__header" />
    <div class="admin-layout__body">
      <SideMenu class="admin-layout__aside" />
      <AppMain class="admin-layout__main" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.admin-layout {
  display: flex;
  flex-direction: column;
  height: 100vh;

  &__header {
    flex-shrink: 0;
  }

  &__body {
    display: flex;
    flex: 1;
    min-height: 0;
  }

  &__aside {
    height: 100%;
  }

  &__main {
    flex: 1;
    min-width: 0;
    height: 100%;
  }
}
</style>

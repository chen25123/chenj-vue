import { ref } from 'vue'
import { defineStore } from 'pinia'

/** Global app UI state, e.g. sidebar collapse. */
export const useAppStore = defineStore('app', () => {
  const sidebarCollapsed = ref(false)

  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  return { sidebarCollapsed, toggleSidebar }
})

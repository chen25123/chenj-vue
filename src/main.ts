import 'ant-design-vue/dist/reset.css'
import '@/styles/index.scss'

import { createApp } from 'vue'
import Antd from 'ant-design-vue'

import App from './App.vue'
import router from './router'
import pinia from './stores'
import { usePermissionStore } from './stores/permission'

const app = createApp(App)

app.use(pinia)
app.use(router)
app.use(Antd)

// Generate accessible routes & the sidebar menu tree.
// TODO: after auth is enabled, generate routes based on the logged-in user.
usePermissionStore(pinia).generateRoutes()

app.mount('#app')

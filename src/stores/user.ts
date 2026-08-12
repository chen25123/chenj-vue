import { ref } from 'vue'
import { defineStore } from 'pinia'

import { getUserInfoApi, loginApi, type UserInfo } from '@/api/user'
import { getToken, removeToken, setToken } from '@/utils/auth'

/** User store: token + profile, wired to the auth API. */
export const useUserStore = defineStore('user', () => {
  const token = ref(getToken())
  const userInfo = ref<UserInfo | null>(null)

  /** Login and persist the token. */
  async function login(payload: { username: string; password: string }) {
    const result = await loginApi(payload)
    token.value = result.token
    setToken(result.token)
  }

  /** Fetch the current user profile. */
  async function fetchUserInfo() {
    userInfo.value = await getUserInfoApi()
    return userInfo.value
  }

  /** Clear the session. */
  function logout() {
    token.value = ''
    userInfo.value = null
    removeToken()
  }

  return { token, userInfo, login, fetchUserInfo, logout }
})

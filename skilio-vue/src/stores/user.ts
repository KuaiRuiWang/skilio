import { defineStore } from 'pinia'
import Cookies from 'js-cookie'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: Cookies.get('token') || '',
    user: null
  }),
  getters: {
    isLoggedIn: (state) => !!state.token,
    getUser: (state) => state.user
  },
  actions: {
    setToken(token: string) {
      this.token = token
      // 设置两个Cookie，确保兼容性
      Cookies.set('token', token, { expires: 7 })
      // 同时设置authentication cookie，这是后端JWT拦截器需要的名称
      Cookies.set('authentication', token, { expires: 7 })
    },
    setUser(user: any) {
      this.user = user
    },
    logout() {
      this.token = ''
      this.user = null
      Cookies.remove('token')
      Cookies.remove('authentication')
    }
  }
}) 
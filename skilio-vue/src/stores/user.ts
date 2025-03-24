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
      // 设置Cookie，过期时间7天
      Cookies.set('token', token, { expires: 7 })
    },
    setUser(user: any) {
      this.user = user
    },
    logout() {
      this.token = ''
      this.user = null
      Cookies.remove('token')
    }
  }
}) 
import { defineStore } from 'pinia'
import Cookies from 'js-cookie'
import { getNavbarInfo } from '../api/auth'

// 用户类型定义
export interface User {
  id: number
  username: string
  avatarUrl?: string
  // 其他可能的用户属性
}

export const useUserStore = defineStore('user', {
  state: () => ({
    token: Cookies.get('token') || Cookies.get('authentication') || '',
    user: null as User | null,
    isLoadingUser: false,
    lastFetchTime: 0 // 上次获取用户信息的时间戳
  }),
  getters: {
    isLoggedIn: (state) => !!state.token && state.token.length > 0,
    getUser: (state) => state.user
  },
  actions: {
    setToken(token: string) {
      if (!token) return

      this.token = token
      // 设置两个Cookie，确保兼容性
      Cookies.set('token', token, { expires: 7 })
      // 同时设置authentication cookie，这是后端JWT拦截器需要的名称
      Cookies.set('authentication', token, { expires: 7 })

      // 当设置新token时，清除上次获取时间，强制重新获取用户信息
      this.lastFetchTime = 0
    },
    setUser(user: User) {
      if (!user) return

      this.user = user
      // 更新获取时间
      this.lastFetchTime = Date.now()
    },
    logout() {
      this.token = ''
      this.user = null
      this.lastFetchTime = 0
      Cookies.remove('token')
      Cookies.remove('authentication')
      localStorage.removeItem('currentUserId')
    },
    // 检查用户信息是否完整，如果不完整则尝试获取
    async ensureUserInfo() {
      // 如果没有token，直接返回null
      if (!this.token) {
        console.warn('尝试获取用户信息但没有token')
        return null
      }

      // 如果有用户信息且距离上次获取时间不超过30分钟，直接返回
      const thirtyMinutes = 30 * 60 * 1000
      if (this.user && this.user.id && (Date.now() - this.lastFetchTime) < thirtyMinutes) {
        return this.user
      }

      // 否则重新获取用户信息
      return this.fetchUserInfo()
    },
    // 获取用户信息
    async fetchUserInfo() {
      if (this.isLoadingUser) {
        console.log('已有获取用户信息的请求正在进行中')
        return this.user
      }

      try {
        console.log('开始获取用户信息')
        this.isLoadingUser = true
        const navbarInfo = await getNavbarInfo()

        if (navbarInfo && navbarInfo.userId) {
          console.log('成功获取用户信息:', navbarInfo)

          // 保存当前用户ID到localStorage，方便其他组件使用
          localStorage.setItem('currentUserId', String(navbarInfo.userId))

          // 如果用户信息已存在，更新它
          if (this.user) {
            this.user = {
              ...this.user,
              id: navbarInfo.userId,
              username: navbarInfo.username || this.user.username,
              avatarUrl: navbarInfo.avatar || this.user.avatarUrl
            }
          } else {
            // 否则创建新的用户信息
            this.user = {
              id: navbarInfo.userId,
              username: navbarInfo.username || '',
              avatarUrl: navbarInfo.avatar || ''
            }
          }

          // 更新获取时间
          this.lastFetchTime = Date.now()
        } else {
          console.warn('获取用户信息返回为空或无效')
        }

        return this.user
      } catch (error) {
        console.error('获取用户信息失败:', error)
        return null
      } finally {
        this.isLoadingUser = false
      }
    }
  }
}) 
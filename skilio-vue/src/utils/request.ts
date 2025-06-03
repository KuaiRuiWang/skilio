import axios from 'axios'
import Cookies from 'js-cookie'
import { useUserStore } from '../stores/user'

// 创建axios实例
const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 15000
})

// 请求拦截器
request.interceptors.request.use(
  config => {
    // 优先从Cookie获取token
    const token = Cookies.get('token') || Cookies.get('authentication')

    if (token) {
      // 同时设置两个可能的认证头，确保兼容性
      config.headers['authentication'] = token
      config.headers['Authorization'] = `Bearer ${token}`
    } else {
      // 如果Cookie中没有token，尝试从store获取
      try {
        const userStore = useUserStore()
        if (userStore.token) {
          config.headers['authentication'] = userStore.token
          config.headers['Authorization'] = `Bearer ${userStore.token}`
        }
      } catch (e) {
        console.warn('无法从store获取token:', e)
      }
    }

    return config
  },
  error => {
    console.error('请求发送失败:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
request.interceptors.response.use(
  response => {
    // 检查响应中是否包含新的token，如果有则更新
    const newToken = response.headers['new-token'] || response.headers['authentication']
    if (newToken) {
      try {
        const userStore = useUserStore()
        userStore.setToken(newToken)
      } catch (e) {
        console.warn('无法更新token:', e)
      }
    }

    return response.data
  },
  error => {
    if (error.response) {
      if (error.response.status === 401) {
        // token过期或无效
        console.warn('认证失败，请重新登录')
        try {
          const userStore = useUserStore()
          userStore.logout()

          // 如果不是在登录页，才跳转
          if (window.location.pathname !== '/login') {
            window.location.href = `/login?redirect=${encodeURIComponent(window.location.pathname + window.location.search)}`
          }
        } catch (e) {
          console.error('登出操作失败:', e)
        }
      } else {
        console.error('请求失败:', error.response.status, error.response.data)
      }
    } else if (error.request) {
      console.error('未收到响应:', error.request)
    } else {
      console.error('请求配置错误:', error.message)
    }

    return Promise.reject(error)
  }
)

export default request 
import type { InternalAxiosRequestConfig } from 'axios'
import Cookies from 'js-cookie'

export const requestInterceptor = {
  onFulfilled: (config: InternalAxiosRequestConfig) => {
    // 添加token到请求头，使用后端定义的token名称
    const token = Cookies.get('token')  // 统一使用名为'token'的Cookie
    if (token) {
      config.headers['authentication'] = token  // 使用与后端一致的请求头名称
    }

    // 添加时间戳防止缓存
    if (config.method === 'get') {
      config.params = {
        ...config.params,
        _t: Date.now()
      }
    }

    return config
  },
  onRejected: (error: any) => {
    return Promise.reject(error)
  }
} 
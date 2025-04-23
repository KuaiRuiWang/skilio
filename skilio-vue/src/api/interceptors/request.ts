import type { InternalAxiosRequestConfig } from 'axios'
import Cookies from 'js-cookie'

export const requestInterceptor = {
  onFulfilled: (config: InternalAxiosRequestConfig) => {
    // 添加token到请求头，使用后端定义的token名称
    const token = Cookies.get('token')  // 统一使用名为'token'的Cookie
    if (token) {
      // 设置多种可能的请求头名称，提高与后端的兼容性
      config.headers['authentication'] = token  // 当前配置的请求头名称
      config.headers['Authorization'] = `Bearer ${token}`  // 标准OAuth格式
      config.headers['token'] = token  // 简单的token头
      // 确保与JwtTokenUseInterceptor中的jwtProperties.getUserTokenName()一致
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
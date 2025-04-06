import type { InternalAxiosRequestConfig } from 'axios'
import Cookies from 'js-cookie'

export const requestInterceptor = {
  onFulfilled: (config: InternalAxiosRequestConfig) => {
    // 添加token到请求头，使用后端定义的token名称
    const token = Cookies.get('wx_token')  // 使用与后端JwtProperties中wxTokenName对应的token名
    if (token) {
      config.headers['Authorization'] = token  // 直接设置token，后端会解析Bearer前缀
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
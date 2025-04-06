import axios from 'axios'
import type { AxiosInstance } from 'axios'
import { requestInterceptor, responseInterceptor } from './interceptors'

// 创建 axios 实例
const http: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 添加请求拦截器
http.interceptors.request.use(
  requestInterceptor.onFulfilled,
  requestInterceptor.onRejected
)

// 添加响应拦截器
http.interceptors.response.use(
  responseInterceptor.onFulfilled,
  responseInterceptor.onRejected
)

export default http 
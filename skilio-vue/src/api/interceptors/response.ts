import type { AxiosResponse } from 'axios'
import { useUserStore } from '../../stores/user'
import { ElMessage } from 'element-plus'

interface ResultData<T = any> {
  code: number  // 1成功，0和其它数字为失败
  msg: string   // 错误信息
  data: T       // 数据
}

export const responseInterceptor = {
  onFulfilled: (response: AxiosResponse<ResultData>) => {
    const res = response.data

    // 根据后端Result类的定义，code为1表示成功
    if (res.code === 1) {
      // 如果data中还有data属性，则返回内层data
      if (res.data && typeof res.data === 'object' && 'data' in res.data) {
        return res.data.data
      }
      // 否则返回外层data
      return res.data
    }

    // 处理业务错误
    ElMessage.error(res.msg || '请求失败')
    return Promise.reject(new Error(res.msg || '请求失败'))
  },
  onRejected: (error: any) => {
    // 处理 HTTP 状态码错误
    if (error.response) {
      const status = error.response.status
      
      switch (status) {
        case 401:
          // token过期或无效，跳转到登录页
          const userStore = useUserStore()
          userStore.logout()
          window.location.href = '/login'
          break
        case 403:
          ElMessage.error('没有权限访问')
          break
        case 404:
          ElMessage.error('请求的资源不存在')
          break
        case 500:
          ElMessage.error('服务器错误')
          break
        default:
          ElMessage.error('网络错误')
      }
    } else if (error.request) {
      // 请求发出但没有收到响应
      ElMessage.error('网络连接失败，请检查网络')
    } else {
      // 请求配置出错
      ElMessage.error('请求配置错误')
    }

    return Promise.reject(error)
  }
} 
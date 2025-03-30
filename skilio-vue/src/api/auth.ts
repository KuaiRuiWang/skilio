import request from '../utils/request'

// 用户登录接口参数
export type userLoginDTO = {
  username?: string
  phone?: string
  email?: string
  password: string
}

// 登录响应数据接口
export type userLoginVO = {
  id: number
  name: string
  token: string
}

// 后端通用响应格式
export type Result<T> = {
  code: number
  msg: string
  data: T
}

/**
 * 用户登录
 * @param data 登录参数
 * @returns Promise<Result<UserLoginVO>>
 */
export function login(data: userLoginDTO) {
  return request<any, Result<userLoginVO>>({
    url: '/user/user/login',
    method: 'post',
    data
  })
}

/**
 * 用户注册
 * @param data 注册参数
 * @returns Promise<Result<string>>
 */
export function signUp(data: any) {
  return request<any, Result<string>>({
    url: '/user/user/signUp',
    method: 'post',
    data
  })
}

/**
 * 测试Token有效性
 * @returns Promise<Result<string>>
 */
export function testToken() {
  return request<any, Result<string>>({
    url: '/user/user/testToken',
    method: 'get'
  })
} 
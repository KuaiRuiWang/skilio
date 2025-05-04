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
 * 导航栏用户信息接口
 */
export interface NavbarInfoVO {
  /**
   * 用户ID
   */
  userId: number

  /**
   * 用户名
   */
  username: string

  /**
   * 用户头像URL
   */
  avatar: string

  /**
   * 用户简介
   */
  bio: string

  /**
   * 技能币余额
   */
  skillCoinBalance: number

  /**
   * 未读消息数
   */
  unreadMessageCount: number
}

/**
 * 用户登录
 * @param data 登录参数
 * @returns Promise<Result<UserLoginVO>>
 */
export function login(data: userLoginDTO) {
  return request<any, Result<userLoginVO>>({
    url: '/api/v1/users/login',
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
    url: '/api/v1/users/signUp',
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
    url: '/api/v1/users/testToken',
    method: 'get'
  })
}

/**
 * 获取导航栏用户信息
 * @returns Promise<NavbarInfoVO> 当前用户的导航栏信息
 */
export function getNavbarInfo() {
  return request<any, Result<NavbarInfoVO>>({
    url: '/api/v1/users/navbar',
    method: 'get'
  }).then(response => {
    // 直接返回数据，因为响应拦截器已经处理了错误和数据提取
    return response.data
  }).catch(error => {
    console.error('获取导航栏信息失败:', error)
    // 返回默认值，避免UI显示错误
    return {
      userId: 0,
      username: '未登录',
      avatar: '',
      bio: '',
      skillCoinBalance: 0,
      unreadMessageCount: 0
    } as NavbarInfoVO
  })
} 
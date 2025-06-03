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
   * 真实姓名
   */
  name: string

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
 * 用户主页信息接口
 */
export interface UserProfileVO {
  /**
   * 用户ID
   */
  userId: number

  /**
   * 用户名
   */
  username: string

  /**
   * 真实姓名
   */
  name: string

  /**
   * 用户头像URL
   */
  avatarUrl: string

  /**
   * 用户简介
   */
  bio: string

  /**
   * 地理位置
   */
  location: string

  /**
   * 个人主页URL
   */
  personalUrl: string

  /**
   * 性别
   */
  sex: string

  /**
   * 账号状态
   */
  status: string

  /**
   * 已教课程数
   */
  taughtCourseCount: number

  /**
   * 已学课程数
   */
  learnedCourseCount: number

  /**
   * 技能币余额
   */
  skillCoinBalance: number

  /**
   * 注册时间
   */
  createTime: string

  /**
   * 最后在线时间戳
   */
  lastOnline: number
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
    const navbarInfo = response.data

    // 将导航栏信息保存到localStorage，方便其他组件使用
    if (navbarInfo) {
      localStorage.setItem('navbarInfo', JSON.stringify(navbarInfo))
    }

    return navbarInfo
  }).catch(error => {
    console.error('获取导航栏信息失败:', error)
    // 返回默认值，避免UI显示错误
    const defaultInfo = {
      userId: 0,
      username: '未登录',
      avatar: '',
      bio: '',
      skillCoinBalance: 0,
      unreadMessageCount: 0
    } as NavbarInfoVO

    return defaultInfo
  })
}

/**
 * 根据用户ID获取用户主页信息
 * @param userId 用户ID
 * @returns Promise<UserProfileVO> 用户主页信息
 */
export function getUserProfile(userId: number) {
  return request<any, Result<UserProfileVO>>({
    url: `/api/v1/users/profile/${userId}`,
    method: 'get'
  }).then(response => {
    // 响应拦截器已经处理了错误和数据提取，直接返回data
    return response.data
  }).catch(error => {
    console.error(`获取用户 ${userId} 主页信息失败:`, error)
    // 抛出错误，让调用方处理
    throw new Error(`获取用户主页信息失败: ${error.message || '未知错误'}`)
  })
} 
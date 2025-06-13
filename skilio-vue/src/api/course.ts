import http from './http'

/**
 * 技能分类相关接口和类型定义
 */

// 课程类型定义
export interface Course {
  id: string
  userId: number
  categoryId: number
  type: number // 0: 想学, 1: 想教
  courseName: string
  imageUrl: string | null
  description: string | null
  skillcoinPrice: number
  status: number
  createTime: string
  updateTime: string
}

// 发布"我能教"技能的请求参数
export interface TeachSkillRequest {
  userId?: number       // 用户ID，后端可能会从token获取
  categoryId: number    // 技能分类ID
  courseName: string    // 技能课程名称
  description: string   // 详细描述
  imageUrl?: string     // 课程封面图URL
  skillcoinPrice: number // 技能币价格
}

// 发布"想学习"技能的请求参数
export interface LearnSkillRequest {
  userId?: number       // 用户ID，后端可能会从token获取
  categoryId: number    // 技能分类ID
  courseName: string    // 技能课程名称
  description: string   // 学习需求描述
  imageUrl?: string     // 技能图片URL (在想学习表中为必填，但前端可能不需要)
  skillcoinPrice: number // 技能币价格
}

// API响应通用类型
interface ApiResponse<T> {
  code: number
  msg: string
  data: T
}

// 带用户信息的课程类型定义
export interface CourseWithUser extends Course {
  userName: string
  userAvatar: string
}

// 带用户信息的课程响应类型
export interface CourseWithUserResponse {
  code: number
  msg: string
  data: CourseWithUser[]
}

// 课程响应类型
export interface CourseResponse {
  code: number
  msg: string
  data: Course[]
}


// 技能分类类型定义
export interface SkillCategory {
  id: number
  categoryName: string
  status: boolean
}

// 技能分类列表响应类型
export interface SkillCategoryResponse {
  code: number
  msg: string
  data: SkillCategory[]
}

//技能详细信息
export interface SkillDetails {
  id: string
  type: number
  courseName: string
  imageUrl: string
  skillcoinPrice: number
  description: string
  userId: number
  username: string
  avatarUrl: string
  bio: string
}

// 我的教学课程返回类型
export interface TeachingCoursesVO {
  id: string
  courseName: string
  imageUrl: string
  description: string
  skillcoinPrice: number
  status: number
  createTime: string
  updateTime: string
}

// 我的学习课程返回类型
export interface LeaningCoursesVO {
  id: string
  courseName: string
  imageUrl: string
  description: string
  skillcoinPrice: number
  status: number
  createTime: string
  updateTime: string
}

// 润色描述的请求参数
export interface RetouchDescriptionDTO {
  courseName: string
  categoryName: string
  description: string
}

/**
 * 发布"我能教"技能
 * @param teachData 教学技能数据
 * @returns Promise<void> 发布成功后不需要返回值
 */
export function publishTeachSkill(teachData: TeachSkillRequest): Promise<void> {
  console.log('发布"我能教"技能:', teachData)
  return http.post<ApiResponse<any>>('/course/course/publish/teach', teachData)
    .then(response => {
      console.log('发布"我能教"技能成功:', response)
    })
    .catch(error => {
      console.error('发布"我能教"技能失败:', error)
      throw error
    })
}

/**
 * 发布"想学习"技能
 * @param learnData 学习需求数据
 * @returns Promise<void> 发布成功后不需要返回值
 */
export function publishLearnSkill(learnData: LearnSkillRequest): Promise<void> {
  console.log('发布"想学习"技能:', learnData)
  return http.post<ApiResponse<any>>('/course/course/publish/learn', learnData)
    .then(response => {
      console.log('发布"想学习"技能成功:', response)
    })
    .catch(error => {
      console.error('发布"想学习"技能失败:', error)
      throw error
    })
}

/**
 * 根据技能ID获取技能详情
 * @param id 技能ID
 * @returns Promise<SkillDetails> 技能详情
 */
export function getSkillDetails(courseId: string): Promise<SkillDetails> {
  console.log('调用获取技能详情API, 课程ID:', courseId)
  return http.get<{ code: number; msg: string; data: SkillDetails }>(`/course/course/details/${courseId}`)
    .then(response => {
      console.log('获取技能详情成功:', response)
      return response as unknown as SkillDetails
    })
    .catch(error => {
      console.error('获取技能详情失败:', error)
      throw error
    })
}


/**
 * 获取所有可用的技能分类
 * @returns Promise<SkillCategory[]> 技能分类列表
 */
export function listCategories(): Promise<SkillCategory[]> {
  console.log('正在获取分类列表...')
  return http.get<SkillCategoryResponse>('/course/course/categories')
    .then(response => {
      console.log('获取分类列表成功:', response)
      return response as unknown as SkillCategory[]
    })
    .catch(error => {
      console.error('获取分类列表失败:', error)
      return [] // 返回空数组而不是抛出错误，避免整个应用崩溃
    })
}

/**
 * 获取推荐课程列表
 * @param type 课程类型，0表示想学，1表示想教
 * @param categoryId 分类ID
 * @param searchKeyword 搜索关键字，用于模糊匹配课程名和用户名
 * @returns Promise<CourseWithUser[]> 带用户信息的课程列表
 */
export function getRecommendedCourses(
  type: number,
  categoryId?: number,
  searchKeyword?: string
): Promise<CourseWithUser[]> {
  const params: Record<string, any> = {
    type,
    categoryId: categoryId !== undefined ? categoryId : 101 // 添加默认分类ID为101
  }

  // 添加搜索关键字参数
  if (searchKeyword && searchKeyword.trim()) {
    params.searchKeyword = searchKeyword.trim()
  }

  console.log('API请求参数:', params)
  return http.get<CourseWithUserResponse>('/course/course/recommended', { params }) as unknown as Promise<CourseWithUser[]>
}

/**
 * 获取指定分类的相关技能推荐课程
 * @param type 课程类型
 * @returns Promise<CourseWithUser[]> 带用户信息的课程列表
 */
export function getRelatedSkillsByType(
  type: number
): Promise<CourseWithUser[]> {
  console.log('调用获取相关技能API, 类型:', type)
  const params = { type, pageSize: 3 };
  return http.get<CourseWithUserResponse>('/course/course/related', { params })
    .then(response => {
      console.log('获取相关技能成功:', response)
      return response as unknown as CourseWithUser[]
    })
    .catch(error => {
      console.error('获取相关技能失败:', error)
      return [] // 返回空数组避免页面崩溃
    })
}

/**
 * 获取我的教学课程列表
 * @returns Promise<TeachingCoursesVO[]> 我的教学课程列表
 */
export function getMyTeachingCourses(): Promise<TeachingCoursesVO[]> {
  return http.get('/course/course/myTeaching')
}

/**
 * 获取我的学习课程列表
 * @returns Promise<LeaningCoursesVO[]> 我的学习课程列表
 */
export function getMyLearningCourses(): Promise<LeaningCoursesVO[]> {
  return http.get('/course/course/myLearning')
}

/**
 * AI润色描述
 * @param data 润色描述数据
 * @returns Promise<string> 润色后的描述文本
 */
export function retouchDescription(data: RetouchDescriptionDTO): Promise<string> {
  return http.post<{code: number; msg: string; data: string}>('/ai/retouchDescription', data)
    .then(response => {
      console.log('润色描述成功:', response)
      return response as unknown as string
    })
    .catch(error => {
      console.error('润色描述失败:', error)
      throw error
    })
}

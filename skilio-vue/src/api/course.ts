import http from './http'

/**
 * 技能分类相关接口和类型定义
 */

// 技能分类类型定义
export interface SkillCategory {
  id: number        // 对应后端Long类型
  categoryName: string
  status: boolean
}

// 技能分类列表响应类型
export interface SkillCategoryResponse {
  code: number
  msg: string
  data: SkillCategory[]
}

/**
 * 获取所有可用的技能分类
 * @returns Promise<SkillCategory[]> 技能分类列表
 */
export function listCategories(): Promise<SkillCategory[]> {
  return http.get<SkillCategoryResponse>('/course/course/categories') as unknown as Promise<SkillCategory[]>
}

/**
 * 课程相关接口和类型定义
 */

// 课程查询参数
export interface CourseQueryParams {
  categoryId?: number     // 分类ID
  type?: number          // 课程类型：0-想学，1-想教
  page?: number          // 页码
  size?: number          // 每页数量
}

// 课程信息类型
export interface Course {
  id: number
  type: number          // 0-想学，1-想教
  title: string
  description: string
  imageUrl: string
  userName: string
  userAvatar: string
  price: number
  categoryId: number
  categoryName: string
  createTime: string
  updateTime: string
}

// 课程列表响应类型
export interface CourseListResponse {
  code: number
  msg: string
  data: {
    total: number
    data: Course[]
  }
}

/**
 * 获取课程列表
 * @param params 查询参数
 * @returns Promise<CourseListResponse> 课程列表及分页信息
 */
export function listCourses(params: CourseQueryParams) {
  return http.get<CourseListResponse>('/course/course/list', { params })
}

/**
 * 将课程类型转换为文本
 * @param type 课程类型
 * @returns 课程类型文本
 */
export function getCourseTypeText(type: number): string {
  return type === 1 ? '想教' : '想学'
}

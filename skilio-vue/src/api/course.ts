import http from './http'

/**
 * 技能分类相关接口和类型定义
 */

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

/**
 * 获取所有可用的技能分类
 * @returns Promise<SkillCategory[]> 技能分类列表
 */
export function listCategories(): Promise<SkillCategory[]> {
  return http.get<SkillCategoryResponse>('/course/course/categories') as unknown as Promise<SkillCategory[]>
}

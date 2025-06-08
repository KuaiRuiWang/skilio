import http from './http'

/**
 * 成就对象接口
 */
export interface Achievement {
  id: number | string // 成就ID
  name: string // 成就名称
  iconUrl: string // 图标路径
  description: string // 详细描述
  unlockConditions: number // 成就完成条件
  skillcoinReward: number // 奖励技能币
  status: number // 启用状态：1-启用，0-禁用
  createdAt: string // 创建时间
}

/**
 * 用户成就对象接口
 */
export interface UserAchievement {
  id: number | string // 用户成就ID
  userId: number | string // 用户ID
  achievementId: number | string // 成就ID
  achievementName: string // 成就名称
  iconUrl: string // 图标路径
  description: string // 详细描述
  isCompleted: number // 是否完成：1-已完成，0-未完成
  completionProgress: number // 当前进度
  unlockConditions: number // 解锁条件
  skillcoinReward: number // 奖励技能币
}

/**
 * 响应结果接口
 */
export interface ApiResponse<T> {
  code: number
  msg: string | null
  data: T
}

/**
 * 成就系统API服务
 */
export const achievementApi = {
  /**
   * 获取所有可用成就
   */
  getAllAchievements: async (): Promise<Achievement[]> => {
    const response = await http.get<Achievement[]>('/user/achievement/list')
    return response
  },

  /**
   * 获取当前用户的成就
   */
  getMyAchievements: async (): Promise<UserAchievement[]> => {
    const response = await http.get<UserAchievement[]>('/user/achievement/myAchievements')
    return response
  },

  /**
   * 获取指定用户的成就
   * @param userId 用户ID
   */
  getUserAchievements: async (userId: number | string): Promise<UserAchievement[]> => {
    const response = await http.get<UserAchievement[]>(`/user/achievement/user/${userId}`)
    return response
  },

  /**
   * 更新用户成就进度
   * @param achievementId 成就ID
   * @param progress 进度值
   */
  updateAchievementProgress: async (achievementId: number | string, progress: number): Promise<UserAchievement> => {
    const response = await http.put<UserAchievement>(`/user/achievement/progress/${achievementId}/${progress}`)
    return response
  },

  /**
   * 解锁用户成就
   * @param achievementId 成就ID
   */
  unlockAchievement: async (achievementId: number | string): Promise<string> => {
    const response = await http.post<string>(`/user/achievement/unlock/${achievementId}`)
    return response
  }
} 
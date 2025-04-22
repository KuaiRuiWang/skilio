import http from './http'

/**
 * 排行榜项目数据类型
 */
export interface LeaderboardItemVO {
  /**
   * 排名
   */
  rank: number
  
  /**
   * 用户ID
   */
  userId: number
  
  /**
   * 用户名称
   */
  name: string
  
  /**
   * 用户头像URL
   */
  avatarUrl: string
  
  /**
   * 数值（根据排行榜类型不同，值的含义不同）
   */
  value: number | string
  
  /**
   * 是否是当前登录用户
   */
  isCurrentUser: boolean
}

/**
 * 排行榜数据类型
 */
export interface LeaderboardVO {
  /**
   * 总记录数
   */
  total: number
  
  /**
   * 排行榜列表数据
   */
  list: LeaderboardItemVO[]
  
  /**
   * 当前用户在排行榜中的信息
   */
  currentUser: LeaderboardItemVO | null
}

/**
 * 排名详细信息类型
 */
export interface RankInfo {
  /**
   * 排名
   */
  rank: number
  
  /**
   * 排行榜总人数
   */
  total: number
  
  /**
   * 数值
   */
  value: number | string
}

/**
 * 用户排名信息类型
 */
export interface UserRankVO {
  /**
   * 教学排行信息
   */
  teachRank: RankInfo
  
  /**
   * 学习排行信息
   */
  learnRank: RankInfo
  
  /**
   * 技能币排行信息
   */
  skillRank: RankInfo
}

/**
 * 获取排行榜数据
 * @param type 排行榜类型：teach（教学排行）、learn（学习排行）、skill（技能币排行）
 * @param page 页码，默认为1
 * @param size 每页记录数，默认为10
 * @returns Promise<LeaderboardVO> 排行榜数据
 */
export function getLeaderboard(type: string, page: number = 1, size: number = 10): Promise<LeaderboardVO> {
  console.log('获取排行榜数据:', type, page, size)
  return http.get('/api/v1/leaderboard', {
    params: {
      type,
      page,
      size
    }
  })
    .then((response: any) => {
      const data = response as unknown as Partial<LeaderboardVO>
      console.log('获取排行榜数据成功:', data)
      
      // 使用默认数据结构
      const defaultData: LeaderboardVO = {
        total: 0,
        list: [],
        currentUser: null
      }
      
      // 检查数据是否符合预期
      if (!data || typeof data !== 'object') {
        console.error('排行榜数据格式不正确:', data)
        return defaultData
      }
      
      // 处理数据，填充可能缺失的字段
      const result: LeaderboardVO = {
        total: typeof data.total === 'number' ? data.total : 0,
        list: Array.isArray(data.list) ? data.list : [],
        currentUser: data.currentUser || null
      }
      
      return result
    })
    .catch(error => {
      console.error('获取排行榜数据失败:', error)
      // 返回一个默认的空数据结构，避免前端解析错误
      return {
        total: 0,
        list: [],
        currentUser: null
      }
    })
}

/**
 * 获取当前用户排行信息
 * @returns Promise<UserRankVO> 当前用户在各排行榜中的排名信息
 */
export function getCurrentUserRank(): Promise<UserRankVO> {
  console.log('获取当前用户排名信息')
  return http.get('/api/v1/leaderboard/me')
    .then((response: any) => {
      const data = response as unknown as Partial<UserRankVO>
      console.log('获取当前用户排名信息成功:', data)
      
      const defaultRank = { rank: 0, total: 0, value: 0 }
      
      // 使用默认数据结构
      const defaultData: UserRankVO = {
        teachRank: defaultRank,
        learnRank: defaultRank,
        skillRank: defaultRank
      }
      
      // 检查数据是否符合预期
      if (!data || typeof data !== 'object') {
        console.error('用户排名数据格式不正确:', data)
        return defaultData
      }
      
      // 处理数据，填充可能缺失的字段
      const result: UserRankVO = {
        teachRank: data.teachRank || defaultRank,
        learnRank: data.learnRank || defaultRank,
        skillRank: data.skillRank || defaultRank
      }
      
      return result
    })
    .catch(error => {
      console.error('获取当前用户排名信息失败:', error)
      // 返回一个默认的空数据结构，避免前端解析错误
      const defaultRank = { rank: 0, total: 0, value: 0 }
      return {
        teachRank: defaultRank,
        learnRank: defaultRank,
        skillRank: defaultRank
      }
    })
} 
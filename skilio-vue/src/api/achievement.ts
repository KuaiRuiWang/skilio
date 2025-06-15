import http from './http'

/**
 * 成就对象接口 - 匹配后端AchievementVO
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
 * 注意：这个接口需要后端创建对应的UserAchievementVO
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
  completedAt?: string // 完成时间（可选）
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
   * 对应后端接口：GET /user/achievement/list
   * 已实现 ✅
   */
  getAllAchievements: async (): Promise<Achievement[]> => {
    const response = await http.get<Achievement[]>('/user/achievement/list')
    return response
  },

  /**
   * 获取当前用户的成就
   * 对应后端接口：GET /user/achievement/my
   * 需要后端实现 ❌
   * 
   * 建议后端接口：
   * @GetMapping("/my")
   * @Operation(summary = "获取当前用户的成就", description = "获取当前登录用户的所有成就及完成状态")
   * public Result<List<UserAchievementVO>> getMyAchievements()
   */
  getMyAchievements: async (): Promise<UserAchievement[]> => {
    const response = await http.get<UserAchievement[]>('/user/achievement/my')
    return response
  },

  /**
   * 获取指定用户的成就
   * 对应后端接口：GET /user/achievement/user/{userId}
   * 需要后端实现 ❌
   * 
   * 建议后端接口：
   * @GetMapping("/user/{userId}")
   * @Operation(summary = "获取指定用户的成就", description = "获取指定用户的所有成就及完成状态")
   * public Result<List<UserAchievementVO>> getUserAchievements(@PathVariable Long userId)
   */
  getUserAchievements: async (userId: number | string): Promise<UserAchievement[]> => {
    const response = await http.get<UserAchievement[]>(`/user/achievement/user/${userId}`)
    return response
  },

  /**
   * 更新用户成就进度
   * 对应后端接口：PUT /user/achievement/progress/{achievementId}
   * 需要后端实现 ❌
   * 
   * 建议后端接口：
   * @PutMapping("/progress/{achievementId}")
   * @Operation(summary = "更新用户成就进度", description = "更新指定成就的完成进度")
   * public Result<UserAchievementVO> updateAchievementProgress(
   *   @PathVariable Long achievementId, 
   *   @RequestParam Integer progress
   * )
   */
  updateAchievementProgress: async (achievementId: number | string, progress: number): Promise<UserAchievement> => {
    const response = await http.put<UserAchievement>(`/user/achievement/progress/${achievementId}?progress=${progress}`)
    return response
  },

  /**
   * 解锁用户成就
   * 对应后端接口：POST /user/achievement/unlock/{achievementId}
   * 需要后端实现 ❌
   * 
   * 建议后端接口：
   * @PostMapping("/unlock/{achievementId}")
   * @Operation(summary = "解锁用户成就", description = "解锁指定的用户成就并发放奖励")
   * public Result<String> unlockAchievement(@PathVariable Long achievementId)
   */
  unlockAchievement: async (achievementId: number | string): Promise<string> => {
    const response = await http.post<string>(`/user/achievement/unlock/${achievementId}`)
    return response
  },

  /**
   * 获取成就详情
   * 对应后端接口：GET /user/achievement/detail/{achievementId}
   * 需要后端实现 ❌
   * 
   * 建议后端接口：
   * @GetMapping("/detail/{achievementId}")
   * @Operation(summary = "获取成就详情", description = "获取指定成就的详细信息")
   * public Result<AchievementVO> getAchievementDetail(@PathVariable Long achievementId)
   */
  getAchievementDetail: async (achievementId: number | string): Promise<Achievement> => {
    return await http.get(`/user/achievement/detail/${achievementId}`)
  }
}

/*
=== 后端需要实现的数据表和VO ===

1. 用户成就表 (user_achievements)
CREATE TABLE user_achievements (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '用户成就ID',
  user_id BIGINT UNSIGNED NOT NULL COMMENT '用户ID',
  achievement_id BIGINT UNSIGNED NOT NULL COMMENT '成就ID',
  is_completed TINYINT NOT NULL DEFAULT 0 COMMENT '是否完成：1-已完成，0-未完成',
  completion_progress INT NOT NULL DEFAULT 0 COMMENT '当前进度',
  completed_at DATETIME NULL COMMENT '完成时间',
  created_at DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_user_achievement (user_id, achievement_id),
  KEY idx_user_id (user_id),
  KEY idx_achievement_id (achievement_id)
);

2. UserAchievementVO 类
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserAchievementVO implements Serializable {
    private Long id; // 用户成就ID
    private Long userId; // 用户ID
    private Long achievementId; // 成就ID
    private String achievementName; // 成就名称
    private String iconUrl; // 图标路径
    private String description; // 详细描述
    private Integer isCompleted; // 是否完成：1-已完成，0-未完成
    private Integer completionProgress; // 当前进度
    private Integer unlockConditions; // 解锁条件
    private Integer skillcoinReward; // 奖励技能币
    private LocalDateTime completedAt; // 完成时间
}

3. 建议的Service方法
- List<UserAchievementVO> getMyAchievements(Long userId)
- List<UserAchievementVO> getUserAchievements(Long userId)
- UserAchievementVO updateAchievementProgress(Long userId, Long achievementId, Integer progress)
- String unlockAchievement(Long userId, Long achievementId)
- void initUserAchievements(Long userId) // 用户注册时初始化成就
*/ 
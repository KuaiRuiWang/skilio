package com.hnuit.skilio.server.web.wxUser.service;

import com.hnuit.skilio.server.infra.basic.entity.Achievements;
import com.hnuit.skilio.server.infra.basic.entity.UserAchievements;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.AchievementVO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.UserAchievementVO;

import java.util.List;

/**
 * 成就系统领域服务接口
 */
public interface AchievementDomainService {

    /**
     * 获取所有可用成就列表
     *
     * @return 成就列表
     */
    List<AchievementVO> getAllAchievements();

    /**
     * 获取用户已解锁的成就列表
     *
     * @param userId 用户ID
     * @return 用户已解锁的成就列表
     */
    List<UserAchievementVO> getUserAchievements(Long userId);

    /**
     * 获取当前登录用户的成就列表
     *
     * @return 当前用户的成就列表
     */
    List<UserAchievementVO> getCurrentUserAchievements();

    /**
     * 更新用户成就进度
     *
     * @param userId 用户ID
     * @param achievementId 成就ID
     * @param progress 进度值
     * @return 更新后的用户成就信息
     */
    UserAchievementVO updateUserAchievementProgress(Long userId, Long achievementId, Integer progress);

    /**
     * 检查并解锁用户达成的成就
     *
     * @param userId 用户ID
     * @param achievementId 成就ID
     * @return 如果成就被解锁则返回true，否则返回false
     */
    boolean checkAndUnlockAchievement(Long userId, Long achievementId);
} 
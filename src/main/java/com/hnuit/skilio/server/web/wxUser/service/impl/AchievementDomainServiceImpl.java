package com.hnuit.skilio.server.web.wxUser.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.common.exception.BusinessException;
import com.hnuit.skilio.server.infra.basic.entity.Achievements;
import com.hnuit.skilio.server.infra.basic.entity.UserAchievements;
import com.hnuit.skilio.server.infra.basic.service.IAchievementsService;
import com.hnuit.skilio.server.infra.basic.service.IUserAchievementsService;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.AchievementVO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.UserAchievementVO;
import com.hnuit.skilio.server.web.wxUser.service.AchievementDomainService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.annotation.Resource;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * 成就系统领域服务实现类
 */
@Slf4j
@Service("wxAchievementDomainService")
public class AchievementDomainServiceImpl implements AchievementDomainService {

    @Resource
    private IAchievementsService achievementsService;

    @Resource
    private IUserAchievementsService userAchievementsService;

    /**
     * 获取所有可用成就列表
     *
     * @return 成就列表
     */
    @Override
    public List<AchievementVO> getAllAchievements() {
        // 查询状态为启用的成就
        LambdaQueryWrapper<Achievements> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(Achievements::getStatus, 1);
        List<Achievements> achievements = achievementsService.list(queryWrapper);

        // 转换为VO对象
        return achievements.stream().map(achievement -> {
            AchievementVO vo = new AchievementVO();
            BeanUtils.copyProperties(achievement, vo);
            return vo;
        }).collect(Collectors.toList());
    }

    /**
     * 获取用户已解锁的成就列表
     *
     * @param userId 用户ID
     * @return 用户已解锁的成就列表
     */
    @Override
    public List<UserAchievementVO> getUserAchievements(Long userId) {
        if (userId == null) {
            throw new BusinessException("用户ID不能为空");
        }

        // 查询用户成就记录
        LambdaQueryWrapper<UserAchievements> userAchievementsWrapper = new LambdaQueryWrapper<>();
        userAchievementsWrapper.eq(UserAchievements::getUserId, userId);
        List<UserAchievements> userAchievements = userAchievementsService.list(userAchievementsWrapper);

        // 如果没有成就记录，返回空列表
        if (userAchievements.isEmpty()) {
            return new ArrayList<>();
        }

        // 获取所有成就ID
        List<Long> achievementIds = userAchievements.stream()
                .map(UserAchievements::getAchievementId)
                .collect(Collectors.toList());

        // 查询成就详情
        LambdaQueryWrapper<Achievements> achievementsWrapper = new LambdaQueryWrapper<>();
        achievementsWrapper.in(Achievements::getId, achievementIds);
        List<Achievements> achievements = achievementsService.list(achievementsWrapper);

        // 转换为Map便于查找
        Map<Long, Achievements> achievementMap = achievements.stream()
                .collect(Collectors.toMap(Achievements::getId, achievement -> achievement));

        // 组装返回结果
        return userAchievements.stream().map(userAchievement -> {
            UserAchievementVO vo = new UserAchievementVO();
            BeanUtils.copyProperties(userAchievement, vo);

            // 获取成就详情
            Achievements achievement = achievementMap.get(userAchievement.getAchievementId());
            if (achievement != null) {
                vo.setAchievementName(achievement.getName());
                vo.setIconUrl(achievement.getIconUrl());
                vo.setDescription(achievement.getDescription());
                vo.setUnlockConditions(achievement.getUnlockConditions());
                vo.setSkillcoinReward(achievement.getSkillcoinReward());
            }
            return vo;
        }).collect(Collectors.toList());
    }

    /**
     * 获取当前登录用户的成就列表
     *
     * @return 当前用户的成就列表
     */
    @Override
    public List<UserAchievementVO> getCurrentUserAchievements() {
        Long currentUserId = BaseContext.getCurrentId();
        if (currentUserId == null) {
            throw new BusinessException("用户未登录");
        }
        return getUserAchievements(currentUserId);
    }

    /**
     * 更新用户成就进度
     *
     * @param userId 用户ID
     * @param achievementId 成就ID
     * @param progress 进度值
     * @return 更新后的用户成就信息
     */
    @Override
    @Transactional
    public UserAchievementVO updateUserAchievementProgress(Long userId, Long achievementId, Integer progress) {
        if (userId == null || achievementId == null || progress == null) {
            throw new BusinessException("参数不能为空");
        }

        // 获取成就和用户成就记录
        AchievementUserData data = getAchievementUserData(userId, achievementId);
        Achievements achievement = data.getAchievement();
        UserAchievements userAchievement = data.getUserAchievement();

        // 如果不存在则创建新记录
        if (userAchievement == null) {
            userAchievement = new UserAchievements();
            userAchievement.setUserId(userId);
            userAchievement.setAchievementId(achievementId);
            userAchievement.setCompletionProgress(progress);
            userAchievement.setIsCompleted(0); // 默认未完成
            userAchievementsService.save(userAchievement);
        } else {
            // 已存在则更新进度
            userAchievement.setCompletionProgress(progress);
            userAchievementsService.updateById(userAchievement);
        }

        // 检查是否达成成就
        if (progress >= achievement.getUnlockConditions() && userAchievement.getIsCompleted() == 0) {
            userAchievement.setIsCompleted(1);
            userAchievementsService.updateById(userAchievement);
            
            // 这里可以添加奖励技能币的逻辑
            log.info("用户{}达成成就{}，奖励{}技能币", userId, achievement.getName(), achievement.getSkillcoinReward());
            // TODO: 调用技能币服务增加用户技能币
        }

        // 构建返回对象
        return buildUserAchievementVO(userAchievement, achievement);
    }

    /**
     * 检查并解锁用户达成的成就
     *
     * @param userId 用户ID
     * @param achievementId 成就ID
     * @return 如果成就被解锁则返回true，否则返回false
     */
    @Override
    @Transactional
    public boolean checkAndUnlockAchievement(Long userId, Long achievementId) {
        if (userId == null || achievementId == null) {
            throw new BusinessException("参数不能为空");
        }

        // 获取成就和用户成就记录
        AchievementUserData data = getAchievementUserData(userId, achievementId);
        Achievements achievement = data.getAchievement();
        UserAchievements userAchievement = data.getUserAchievement();

        // 如果不存在则创建新记录
        if (userAchievement == null) {
            userAchievement = new UserAchievements();
            userAchievement.setUserId(userId);
            userAchievement.setAchievementId(achievementId);
            userAchievement.setCompletionProgress(achievement.getUnlockConditions());
            userAchievement.setIsCompleted(1); // 直接设置为已完成
            userAchievementsService.save(userAchievement);
            
            // 这里可以添加奖励技能币的逻辑
            log.info("用户{}达成成就{}，奖励{}技能币", userId, achievement.getName(), achievement.getSkillcoinReward());
            // TODO: 调用技能币服务增加用户技能币
            
            return true;
        } else if (userAchievement.getIsCompleted() == 0) {
            // 已存在但未完成，则设置为已完成
            userAchievement.setCompletionProgress(achievement.getUnlockConditions());
            userAchievement.setIsCompleted(1);
            userAchievementsService.updateById(userAchievement);
            
            // 这里可以添加奖励技能币的逻辑
            log.info("用户{}达成成就{}，奖励{}技能币", userId, achievement.getName(), achievement.getSkillcoinReward());
            // TODO: 调用技能币服务增加用户技能币
            
            return true;
        }
        
        // 已经完成过，不需要再次解锁
        return false;
    }
    
    /**
     * 获取成就和用户成就记录数据
     * 
     * @param userId 用户ID
     * @param achievementId 成就ID
     * @return 包含成就和用户成就记录的数据对象
     */
    private AchievementUserData getAchievementUserData(Long userId, Long achievementId) {
        // 查询成就信息
        Achievements achievement = achievementsService.getById(achievementId);
        if (achievement == null) {
            throw new BusinessException("成就不存在");
        }

        // 查询用户成就记录
        LambdaQueryWrapper<UserAchievements> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(UserAchievements::getUserId, userId)
                .eq(UserAchievements::getAchievementId, achievementId);
        UserAchievements userAchievement = userAchievementsService.getOne(queryWrapper);
        
        return new AchievementUserData(achievement, userAchievement);
    }
    
    /**
     * 构建用户成就VO对象
     * 
     * @param userAchievement 用户成就实体
     * @param achievement 成就实体
     * @return 用户成就VO
     */
    private UserAchievementVO buildUserAchievementVO(UserAchievements userAchievement, Achievements achievement) {
        UserAchievementVO vo = new UserAchievementVO();
        BeanUtils.copyProperties(userAchievement, vo);
        vo.setAchievementName(achievement.getName());
        vo.setIconUrl(achievement.getIconUrl());
        vo.setDescription(achievement.getDescription());
        vo.setUnlockConditions(achievement.getUnlockConditions());
        vo.setSkillcoinReward(achievement.getSkillcoinReward());
        return vo;
    }
    
    /**
     * 成就和用户成就记录数据传输内部类
     */
    private static class AchievementUserData {
        private final Achievements achievement;
        private final UserAchievements userAchievement;
        
        public AchievementUserData(Achievements achievement, UserAchievements userAchievement) {
            this.achievement = achievement;
            this.userAchievement = userAchievement;
        }
        
        public Achievements getAchievement() {
            return achievement;
        }
        
        public UserAchievements getUserAchievement() {
            return userAchievement;
        }
    }
} 
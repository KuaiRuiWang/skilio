package com.hnuit.skilio.server.web.admin.pojo.vo;

import lombok.Data;

import java.io.Serializable;

/**
 * 用户成就信息VO
 */
@Data
public class UserAchievementVO implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 用户成就ID
     */
    private Long id;

    /**
     * 用户ID
     */
    private Long userId;

    /**
     * 成就ID
     */
    private Long achievementId;

    /**
     * 成就名称
     */
    private String achievementName;

    /**
     * 成就图标
     */
    private String iconUrl;

    /**
     * 成就描述
     */
    private String description;

    /**
     * 是否完成(0否 1是)
     */
    private Integer isCompleted;

    /**
     * 当前进度
     */
    private Integer completionProgress;

    /**
     * 解锁条件
     */
    private Integer unlockConditions;
    
    /**
     * 奖励技能币
     */
    private Integer skillcoinReward;
} 
package com.hnuit.skilio.server.web.admin.pojo.vo;

import lombok.Data;

import java.time.LocalDateTime;

/**
 * 成就视图对象
 */
@Data
public class AchievementVO {
    /**
     * 成就ID
     */
    private Long id;

    /**
     * 成就名称
     */
    private String name;

    /**
     * 图标路径
     */
    private String iconUrl;

    /**
     * 详细描述
     */
    private String description;

    /**
     * 成就完成条件
     */
    private Integer unlockConditions;

    /**
     * 奖励技能币
     */
    private Integer skillcoinReward;

    /**
     * 启用状态: 0-禁用 1-启用
     */
    private Integer status;
    
    /**
     * 完成人数
     */
    private Integer completions;

    /**
     * 创建时间
     */
    private LocalDateTime createdAt;

    /**
     * 更新时间
     */
    private LocalDateTime updatedAt;
} 
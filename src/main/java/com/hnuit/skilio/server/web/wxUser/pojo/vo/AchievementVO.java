package com.hnuit.skilio.server.web.wxUser.pojo.vo;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;
import java.time.LocalDateTime;

/**
 * 成就VO对象
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AchievementVO implements Serializable {

    private static final long serialVersionUID = 1L;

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
     * 启用状态
     */
    private Integer status;

    /**
     * 创建时间
     */
    private LocalDateTime createdAt;
} 
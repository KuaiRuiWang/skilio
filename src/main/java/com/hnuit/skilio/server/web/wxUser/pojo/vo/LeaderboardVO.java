package com.hnuit.skilio.server.web.wxUser.pojo.vo;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;
import java.math.BigDecimal;

/**
 * 排行榜VO
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class LeaderboardVO implements Serializable {

    private static final long serialVersionUID = 1L;
    
    /**
     * 排行榜类型枚举
     */
    public enum LeaderboardType {
        TEACH_COUNT, // 教授课程数量排行
        LEARN_COUNT, // 学习课程数量排行
        SKILL_COUNT, // 已认证技能数量排行
        SKILLCOIN_BALANCE // 技能币余额排行
    }
    
    /**
     * 排行榜类型
     */
    private LeaderboardType type;

    /**
     * 用户ID
     */
    private Long userId;

    
    /**
     * 用户真实姓名
     */
    private String name;
    
    /**
     * 用户头像
     */
    private String avatar;
    
    /**
     * 排名
     */
    private Integer rank;
    
    /**
     * 教授课程数量
     */
    private Integer teachCount;
    
    /**
     * 学习课程数量
     */
    private Integer learnCount;
    
    /**
     * 已认证的技能数量
     */
    private Integer skillCount;
    
    /**
     * 技能币余额
     */
    private BigDecimal skillcoinBalance;
} 
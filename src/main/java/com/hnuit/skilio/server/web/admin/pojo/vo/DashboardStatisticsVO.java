package com.hnuit.skilio.server.web.admin.pojo.vo;

import lombok.Data;
import java.math.BigDecimal;

/**
 * 仪表盘统计数据VO
 */
@Data
public class DashboardStatisticsVO {
    /**
     * 总用户数
     */
    private Long totalUserCount;
    
    /**
     * 用户增长率（相比上月）
     */
    private Integer userGrowthRate;
    
    /**
     * 技能总数
     */
    private Long totalSkillCount;
    
    /**
     * 技能增长率（相比上月）
     */
    private Integer skillGrowthRate;
    
    /**
     * 本月交易数
     */
    private Long monthlyTransactionCount;
    
    /**
     * 交易增长率（相比上月）
     */
    private Integer transactionGrowthRate;
    
    /**
     * 本月收入
     */
    private BigDecimal monthlyIncome;
    
    /**
     * 收入增长率（相比上月）
     */
    private Integer incomeGrowthRate;
} 
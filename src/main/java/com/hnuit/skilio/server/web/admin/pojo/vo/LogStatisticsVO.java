package com.hnuit.skilio.server.web.admin.pojo.vo;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 日志统计数据VO类
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class LogStatisticsVO {
    
    /**
     * 今日操作次数
     */
    private Integer todayCount;
    
    /**
     * 今日增加百分比
     */
    private Integer todayIncrease;
    
    /**
     * 本周操作次数
     */
    private Integer weekCount;
    
    /**
     * 本周增加百分比
     */
    private Integer weekIncrease;
    
    /**
     * 最活跃管理员
     */
    private String mostActiveAdmin;
    
    /**
     * 最活跃管理员操作次数
     */
    private Integer mostActiveCount;
    
    /**
     * 最频繁操作
     */
    private String mostFrequentOperation;
    
    /**
     * 最频繁操作次数
     */
    private Integer mostFrequentCount;
} 
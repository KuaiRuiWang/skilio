package com.hnuit.skilio.server.web.admin.pojo.vo;

import lombok.Data;

/**
 * 用户增长趋势VO
 */
@Data
public class UserGrowthVO {
    /**
     * 日期标签（如：2023-01-01 或 2023年1月 或 第一周）
     */
    private String dateLabel;
    
    /**
     * 用户数量
     */
    private Long userCount;
} 
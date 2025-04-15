package com.hnuit.skilio.server.web.admin.pojo.vo;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * 交易视图对象
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TransactionVO {
    
    /**
     * 交易ID
     */
    private Long id;
    
    /**
     * 交易金额
     */
    private BigDecimal amount;
    
    /**
     * 交易状态
     */
    private String status;
    
    /**
     * 支付方式
     */
    private String transactionMethod;
    
    /**
     * 创建时间
     */
    private LocalDateTime createTime;
    
    /**
     * 更新时间
     */
    private LocalDateTime updateTime;
    
    /**
     * 课程名称
     */
    private String courseName;
    
    /**
     * 课程类型（1：教授，0：学习）
     */
    private Integer courseType;
    
    /**
     * 课程图片URL
     */
    private String courseImageUrl;
    
    /**
     * 教师姓名
     */
    private String teacherName;
    
    /**
     * 教师头像
     */
    private String teacherAvatar;
    
    /**
     * 学生姓名
     */
    private String studentName;
    
    /**
     * 学生头像
     */
    private String studentAvatar;
    
    /**
     * 平台手续费
     */
    private BigDecimal platformFee;
    
    /**
     * 手续费率
     */
    private String feePercentage;
    
    /**
     * 实际收入
     */
    private BigDecimal actualIncome;
} 
package com.hnuit.skilio.server.web.admin.pojo.vo;

import lombok.Data;
import lombok.Builder;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.experimental.SuperBuilder;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * 订单VO对象，用于交易管理模块
 */
@Data
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
public class OrderVO {
    
    /**
     * 订单ID
     */
    private Long id;
    
    /**
     * 订单金额
     */
    private BigDecimal amount;
    
    /**
     * 支付方式
     */
    private String paymentMethod;
    
    /**
     * 订单状态
     */
    private String status;
    
    /**
     * 创建时间
     */
    private LocalDateTime createdAt;
    
    /**
     * 完成时间
     */
    private LocalDateTime completedAt;
    
    /**
     * 订单描述
     */
    private String description;
    
    /**
     * 买家ID
     */
    private Long userId;
    
    /**
     * 买家用户名
     */
    private String userName;
    
    /**
     * 买家邮箱
     */
    private String userEmail;
    
    /**
     * 买家头像URL
     */
    private String userAvatar;
    
    /**
     * 买家用户名
     */
    private String buyerName;
    
    /**
     * 买家邮箱
     */
    private String buyerEmail;
    
    /**
     * 买家头像
     */
    private String buyerAvatar;
    
    /**
     * 卖家用户名
     */
    private String sellerName;
    
    /**
     * 卖家邮箱
     */
    private String sellerEmail;
    
    /**
     * 卖家头像
     */
    private String sellerAvatar;
    
    /**
     * 课程ID
     */
    private Long courseId;
    
    /**
     * 课程名称
     */
    private String courseName;
    
    /**
     * 课程类型
     */
    private String courseType;
    
    /**
     * 课程图片URL
     */
    private String courseImageUrl;
} 
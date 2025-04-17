package com.hnuit.skilio.server.web.admin.pojo.vo;

import lombok.Data;
import lombok.Builder;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.experimental.SuperBuilder;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * 交易VO对象
 */
@Data
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
public class TransactionVO {
    
    /**
     * 交易ID
     */
    private Long id;
    
    /**
     * 交易类型：充值、提现、退款
     */
    private String type;
    
    /**
     * 交易金额
     */
    private BigDecimal amount;
    
    /**
     * 支付方式
     */
    private String paymentMethod;
    
    /**
     * 交易状态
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
     * 交易描述
     */
    private String description;
    
    /**
     * 用户ID
     */
    private Long userId;
    
    /**
     * 用户名
     */
    private String userName;
    
    /**
     * 用户邮箱
     */
    private String userEmail;
    
    /**
     * 用户头像URL
     */
    private String userAvatar;
    
    /**
     * 是否为退款
     */
    private Boolean isRefund;
    
    /**
     * 买方用户名
     */
    private String buyerName;
    
    /**
     * 买方邮箱
     */
    private String buyerEmail;
    
    /**
     * 买方头像
     */
    private String buyerAvatar;
    
    /**
     * 卖方用户名
     */
    private String sellerName;
    
    /**
     * 卖方邮箱
     */
    private String sellerEmail;
    
    /**
     * 卖方头像
     */
    private String sellerAvatar;
} 
package com.hnuit.skilio.server.web.admin.pojo.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * 交易查询条件DTO
 */
@Data
public class TransactionQueryDTO {
    
    /**
     * 当前页码
     */
    private Integer page = 1;
    
    /**
     * 每页记录数
     */
    private Integer pageSize = 10;
    
    /**
     * 交易ID
     */
    private Long id;
    
    /**
     * 用户ID
     */
    private Long userId;
    
    /**
     * 用户名 (模糊查询)
     */
    private String userName;
    
    /**
     * 交易类型：充值、提现、退款
     */
    private String type;
    
    /**
     * 交易状态：已完成、处理中
     */
    private String status;
    
    /**
     * 最小金额
     */
    private BigDecimal minAmount;
    
    /**
     * 最大金额
     */
    private BigDecimal maxAmount;
    
    /**
     * 开始时间
     */
    private LocalDateTime startTime;
    
    /**
     * 结束时间
     */
    private LocalDateTime endTime;
    
    /**
     * 支付方式
     */
    private String paymentMethod;
} 
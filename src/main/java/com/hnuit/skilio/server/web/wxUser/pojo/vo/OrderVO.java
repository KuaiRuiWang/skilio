package com.hnuit.skilio.server.web.wxUser.pojo.vo;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * <p>
 * 订单VO
 * </p>
 *
 * @author author
 * @since 2025-04-07
 */
@Data
public class OrderVO {
    
    /**
     * 订单ID
     */
    private Long id;
    
    /**
     * 课程ID
     */
    private Long courseId;
    
    /**
     * 课程名称
     */
    private String courseName;
    
    /**
     * 课程图片
     */
    private String courseImageUrl;
    
    /**
     * 买方用户ID
     */
    private Long userBuyId;
    
    /**
     * 买方用户名称
     */
    private String userBuyName;
    
    /**
     * 卖方用户ID
     */
    private Long userSellId;
    
    /**
     * 卖方用户名称
     */
    private String userSellName;
    
    /**
     * 总金额（单位：币）
     */
    private BigDecimal totalAmount;
    
    /**
     * 支付方式（如：微信支付）
     */
    private String transactionMethod;
    
    /**
     * 订单状态(进行中,已完成)
     */
    private String status;
    
    /**
     * 订单创建时间
     */
    private LocalDateTime createTime;
} 
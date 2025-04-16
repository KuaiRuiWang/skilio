package com.hnuit.skilio.server.web.admin.pojo.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.util.Date;

/**
 * 交易分页查询数据传输对象
 */
@Data
public class TransactionPageQueryDTO {

    /**
     * 页码
     */
    private int page = 1;

    /**
     * 每页记录数
     */
    private int pageSize = 10;

    /**
     * 订单ID
     */
    private Long orderId;

    /**
     * 课程名称
     */
    private String courseName;

    /**
     * 用户名（买方或卖方）
     */
    private String userName;

    /**
     * 状态（已完成/进行中/已取消）
     */
    private String status;

    /**
     * 开始时间
     */
    private Date startTime;

    /**
     * 结束时间
     */
    private Date endTime;

    /**
     * 最小金额
     */
    private BigDecimal minAmount;

    /**
     * 最大金额
     */
    private BigDecimal maxAmount;
} 
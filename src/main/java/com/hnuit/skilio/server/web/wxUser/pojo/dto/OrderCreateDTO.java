package com.hnuit.skilio.server.web.wxUser.pojo.dto;

import lombok.Data;

import javax.validation.constraints.NotNull;
import java.io.Serializable;

/**
 * <p>
 * 订单创建DTO
 * </p>
 *
 * @author author
 * @since 2025-04-07
 */
@Data
public class OrderCreateDTO implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 课程ID
     */
    @NotNull(message = "课程ID不能为空")
    private Long courseId;

    /**
     * 支付方式（如：技能币支付）
     */
    private String transactionMethod = "技能币支付";
} 
package com.hnuit.skilio.server.infra.basic.entity;

import java.math.BigDecimal;
import com.baomidou.mybatisplus.annotation.TableName;
import com.baomidou.mybatisplus.annotation.IdType;
import java.time.LocalDateTime;
import com.baomidou.mybatisplus.annotation.TableId;
import java.io.Serializable;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.Accessors;

/**
 * <p>
 * 技能币交易明细记录
 * </p>
 *
 * @author author
 * @since 2025-04-04
 */
@Data
@EqualsAndHashCode(callSuper = false)
@Accessors(chain = true)
@TableName("skillcoin_records")
public class SkillcoinRecords implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 主键ID，唯一标识一条交易记录
     */
    @TableId(value = "id", type = IdType.AUTO)
    private Long id;

    /**
     * 账户ID（逻辑外键，关联技能币余额表），表示交易所属账户
     */
    private Long accountId;

    /**
     * 交易类型：充值/消费/提现/奖励/教学收入
     */
    private String transactionType;

    /**
     * 交易金额（正数表示收入，负数表示支出）
     */
    private BigDecimal transactionAmount;

    /**
     * 支付方式（仅充值/提现时非空）
     */
    private String transactionMethod;

    /**
     * 交易发生时间
     */
    private LocalDateTime transactionTime;

    /**
     * 交易描述（如“购买课程《Python入门》”）
     */
    private String transactionDescription;


}

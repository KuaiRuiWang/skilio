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
 * 用户技能资产排行榜
 * </p>
 *
 * @author author
 * @since 2025-04-04
 */
@Data
@EqualsAndHashCode(callSuper = false)
@Accessors(chain = true)
@TableName("leaderboard")
public class Leaderboard implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 主键ID，唯一标识一条排行榜记录
     */
    @TableId(value = "id", type = IdType.AUTO)
    private Long id;

    /**
     * 用户ID（逻辑外键，关联用户表），每个用户唯一对应一条记录
     */
    private Long userId;

    /**
     * 教授课程数量，非负数
     */
    private Integer teachCount;

    /**
     * 学习课程数量，非负数
     */
    private Integer learnCount;

    /**
     * 已认证的技能数量，非负数
     */
    private Integer skillCount;

    /**
     * 技能币实时余额（非负数），用于排名计算
     */
    private BigDecimal skillcoinBalance;

    /**
     * 最后更新时间，自动维护
     */
    private LocalDateTime updateTime;


}

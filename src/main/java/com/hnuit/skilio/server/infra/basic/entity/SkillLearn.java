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
 * 记录用户学习需求，用于匹配教学服务和展示热门内容
 * </p>
 *
 * @author author
 * @since 2025-04-04
 */
@Data
@EqualsAndHashCode(callSuper = false)
@Accessors(chain = true)
@TableName("skill_learn")
public class SkillLearn implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 主键，自增
     */
    @TableId(value = "id", type = IdType.AUTO)
    private Long id;

    /**
     * 用户ID（逻辑外键，关联用户表）
     */
    private Long userId;

    /**
     * 技能分类ID（逻辑外键，关联技能分类表）
     */
    private Long categoryId;

    /**
     * 技能课程名称（如"想学习吉他弹唱入门"）
     */
    private String courseName;

    /**
     * 学习需求描述（目标/基础等信息）
     */
    private String description;

    /**
     * 技能币价格（支持两位小数）
     */
    private BigDecimal skillcoinPrice;

    /**
     * 状态：待匹配/已匹配/已完成
     */
    private String status;

    /**
     * 创建时间
     */
    private LocalDateTime createTime;

    /**
     * 更新时间
     */
    private LocalDateTime updateTime;


}

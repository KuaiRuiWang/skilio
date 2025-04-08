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
 * 存储技能课程详细信息
 * </p>
 *
 * @author author
 * @since 2025-04-04
 */
@Data
@EqualsAndHashCode(callSuper = false)
@Accessors(chain = true)
@TableName("skill_courses")
public class SkillCourses implements Serializable {

    private static final long serialVersionUID = 1L;


    private Long id;

    /**
     * 关联用户表主键
     */
    private Long userId;

    /**
     * 关联技能分类表主键
     */
    private Long categoryId;

    /**
     * 课程类型：0-想学习，2-能教
     */
    private Integer type;

    /**
     * 0: 想学, 1: 想教
     */
    private Integer type;

    /**
     * 技能课程名称
     */
    private String courseName;

    /**
     * 封面图,允许无封面图
     */
    private String imageUrl;

    private String description;

    private BigDecimal skillcoinPrice;

    private Integer status;

    private LocalDateTime createTime;

    private LocalDateTime updateTime;


}

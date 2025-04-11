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

    /**
     * 课程描述
     */
    private String description;

    /**
     * 课程价格
     */
    private BigDecimal skillcoinPrice;

    /**
     * 课程状态,0: 待审核, 1: 审核通过, 2: 审核不通过
     */
    private Integer status;
    
    /**
     * 浏览次数
     */
    private Integer viewCount;

    private LocalDateTime createTime;

    private LocalDateTime updateTime;


}

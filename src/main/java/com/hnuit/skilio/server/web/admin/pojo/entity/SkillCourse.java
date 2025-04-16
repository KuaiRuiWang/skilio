package com.hnuit.skilio.server.web.admin.pojo.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * 技能课程实体类
 */
@Data
@TableName("skill_courses")
public class SkillCourse {
    
    /**
     * 主键ID，使用雪花算法生成
     */
    @TableId(value = "id", type = IdType.ASSIGN_ID)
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
     * 课程类型（0为想学，1为想教）
     */
    private Integer type;
    
    /**
     * 技能课程名称
     */
    private String courseName;
    
    /**
     * 封面图URL
     */
    private String imageUrl;
    
    /**
     * 技能描述
     */
    private String description;
    
    /**
     * 技能币价格
     */
    private BigDecimal skillcoinPrice;
    
    /**
     * 状态：0表示待审核，1表示审核通过，2表示已拒绝
     */
    private Integer status;
    
    /**
     * 浏览次数
     */
    private Integer viewCount;
    
    /**
     * 创建时间
     */
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createTime;
    
    /**
     * 更新时间
     */
    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updateTime;
} 
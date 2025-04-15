package com.hnuit.skilio.server.infra.es.entity;

import lombok.Data;
import lombok.experimental.Accessors;
import org.dromara.easyes.annotation.IndexField;
import org.dromara.easyes.annotation.IndexId;
import org.dromara.easyes.annotation.IndexName;
import org.dromara.easyes.annotation.rely.FieldType;
import org.dromara.easyes.annotation.rely.IdType;

import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * 课程ES实体类
 */
@Data
@Accessors(chain = true)
@IndexName("skill_courses")
public class SkillCoursesEs implements Serializable {

    private static final long serialVersionUID = 1L;

    @IndexId(type = IdType.CUSTOMIZE)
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
    @IndexField(fieldType = FieldType.TEXT, analyzer = "ik_max_word", searchAnalyzer = "ik_smart")
    private String courseName;

    /**
     * 封面图,允许无封面图
     */
    private String imageUrl;

    /**
     * 课程描述
     */
    @IndexField(fieldType = FieldType.TEXT, analyzer = "ik_max_word", searchAnalyzer = "ik_smart")
    private String courseDesc;

    /**
     * 课程价格
     */
    private BigDecimal skillcoinPrice;

    /**
     * 课程状态,0: 待审核, 1: 审核通过, 2: 审核不通过
     */
    private Integer status;

    /**
     * 用户名
     */
    @IndexField(fieldType = FieldType.TEXT, analyzer = "ik_max_word", searchAnalyzer = "ik_smart")
    private String userName;

    /**
     * 分类名称
     */
    @IndexField(fieldType = FieldType.KEYWORD)
    private String categoryName;

    private LocalDateTime createTime;

    private LocalDateTime updateTime;
} 
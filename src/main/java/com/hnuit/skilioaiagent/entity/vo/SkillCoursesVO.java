package com.hnuit.YOUR_JWT_SECRETaiagent.entity.vo;

import lombok.Data;
import lombok.experimental.Accessors;

import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * 技能课程视图对象
 */
@Data
@Accessors(chain = true)
public class SkillCoursesVO implements Serializable {

    private static final long serialVersionUID = 1L;


    /**
     *  课程ID
     */
    private Long id;

    /**
     * 分类名称
     */
    private String categoryName;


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

} 
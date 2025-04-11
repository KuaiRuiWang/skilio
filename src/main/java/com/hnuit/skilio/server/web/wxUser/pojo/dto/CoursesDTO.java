package com.hnuit.skilio.server.web.wxUser.pojo.dto;

import lombok.Data;

import java.io.Serializable;
import java.math.BigDecimal;

@Data
public class CoursesDTO implements Serializable {
    private static final long serialVersionUID = 1L;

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
}

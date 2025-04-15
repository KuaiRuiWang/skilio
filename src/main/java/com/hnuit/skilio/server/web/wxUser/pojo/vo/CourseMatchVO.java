package com.hnuit.skilio.server.web.wxUser.pojo.vo;

import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

/**
 * <p>
 * 课程匹配信息VO
 * </p>
 *
 * @author author
 * @since 2025-04-06
 */
@Data
public class CourseMatchVO {

    /**
     * 课程ID
     */
    private Long id;

    /**
     * 用户ID
     */
    private Long userId;

    /**
     * 用户名称
     */
    private String userName;

    /**
     * 用户头像URL
     */
    private String avatarUrl;

    /**
     * 用户简介
     */
    private String userBio;

    /**
     * 课程类型：0-想学习，1-能教
     */
    private Integer type;

    /**
     * 技能分类ID
     */
    private Long categoryId;

    /**
     * 技能分类名称
     */
    private String categoryName;

    /**
     * 课程名称
     */
    private String courseName;

    /**
     * 课程描述
     */
    private String description;

    /**
     * 封面图URL
     */
    private String imageUrl;

    /**
     * 价格(技能币)
     */
    private BigDecimal skillcoinPrice;
    
    /**
     * 匹配度(百分比)
     */
    private Integer matchRate;
    
    /**
     * 评分(五星制)
     */
    private BigDecimal rating;
    
    /**
     * 技能标签
     */
    private List<String> tags;
} 
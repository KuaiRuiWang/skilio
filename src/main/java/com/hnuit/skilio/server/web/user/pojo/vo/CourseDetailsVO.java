package com.hnuit.skilio.server.web.user.pojo.vo;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class CourseDetailsVO {

    // ==================== 课程相关属性 ====================
    /**
     * 技能ID（对应URL中的201，如 localhost:5174/skill?201）
     */
    private Long id;

    /**
     * 技能类型
     * 1-我能教（teach）
     * 0-想学习（learn，对应URL中的 type=learn）
     */
    private Integer type;

    /**
     * 课程名称（如URL中的 title=Python基础入门）
     */
    private String courseName;

    /**
     * 课程封面图URL
     */
    private String imageUrl;

    /**
     * 课程价格（技能币）
     */
    private Integer skillcoinPrice;

    /**
     * 课程详细描述（支持HTML富文本）
     */
    private String description;

    // ==================== 用户相关属性 ====================
    /**
     * 用户ID（发布者）
     */
    private Integer userId;

    /**
     * 用户名（发布者用户名）
     */
    private String username;

    /**
     * 用户头像URL
     */
    private String avatarUrl;

    /**
     * 用户个人简介
     */
    private String bio;
}

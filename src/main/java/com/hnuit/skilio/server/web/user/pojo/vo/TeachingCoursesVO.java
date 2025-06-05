package com.hnuit.skilio.server.web.user.pojo.vo;

import lombok.Data;

import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class TeachingCoursesVO implements Serializable {
    private static final long serialVersionUID = 1L;

    /**
     * 用户ID（逻辑外键，关联用户表）
     */
    private Long userId;

    /**
     * 技能分类ID（逻辑外键，关联技能分类表）
     */
    private Long categoryId;

    /**
     * 技能课程名称（如"吉他弹唱入门"）
     */
    private String courseName;

    /**
     * 详细描述（教学内容、方式、适合人群等）
     */
    private String description;

    /**
     * 课程封面图URL
     */
    private String imageUrl;

    /**
     * 技能币价格
     */
    private BigDecimal skillcoinPrice;

    /**
     * 创建时间
     */
    private LocalDateTime createTime;

    /**
     * 更新时间
     */
    private LocalDateTime updateTime;
}

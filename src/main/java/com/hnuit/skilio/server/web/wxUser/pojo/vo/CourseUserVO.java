package com.hnuit.skilio.server.web.wxUser.pojo.vo;

import lombok.Data;
import java.math.BigDecimal;

/**
 * <p>
 * 课程用户信息VO
 * </p>
 *
 * @author author
 * @since 2025-04-06
 */
@Data
public class CourseUserVO {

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
     * 课程类型：0-想学习，1-能教
     */
    private Integer courseType;

    /**
     * 教授课程数量
     */
    private Integer teachCount;

    /**
     * 学习课程数量
     */
    private Integer learnCount;
} 
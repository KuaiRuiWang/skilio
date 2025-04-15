package com.hnuit.skilio.server.web.wxUser.pojo.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * <p>
 * 用户课程交互实体类
 * </p>
 *
 * @author author
 * @since 2025-04-06
 */
@Data
@TableName("skill_user_course_interaction")
public class UserCourseInteraction {

    /**
     * 主键ID
     */
    @TableId(type = IdType.AUTO)
    private Long id;

    /**
     * 用户ID
     */
    private Long userId;

    /**
     * 课程ID
     */
    private Long courseId;

    /**
     * 交互类型：view-浏览, favorite-收藏, contact-联系
     */
    private String interactionType;

    /**
     * 交互时间
     */
    private LocalDateTime interactionTime;

    /**
     * 交互次数
     */
    private Integer interactionCount;

    /**
     * 创建时间
     */
    private LocalDateTime createTime;

    /**
     * 更新时间
     */
    private LocalDateTime updateTime;
} 
package com.hnuit.skilio.server.infra.basic.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.io.Serializable;
import java.time.LocalDateTime;

/**
 * <p>
 * 用户行为日志实体类
 * </p>
 *
 * @author author
 * @since 2025-04-06
 */
@Data
@TableName("skill_user_behavior_log")
public class UserBehaviorLog implements Serializable {

    private static final long serialVersionUID = 1L;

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
     * 目标ID（如课程ID）
     */
    private Long targetId;
    
    /**
     * 目标类型（course, skill等）
     */
    private String targetType;

    /**
     * 行为类型（view-浏览, favorite-收藏, contact-联系）
     */
    private String behaviorType;

    /**
     * 创建时间
     */
    private LocalDateTime createTime;

    /**
     * 次数
     */
    private Integer count;
} 
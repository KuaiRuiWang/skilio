package com.hnuit.skilio.server.web.admin.pojo.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

/**
 * 用户成就进度实体类
 */
@Data
@TableName("user_achievements")
public class UserAchievement {
    /**
     * 主键ID
     */
    @TableId(value = "id", type = IdType.AUTO)
    private Long id;

    /**
     * 用户ID
     */
    private Long userId;

    /**
     * 成就ID
     */
    private Long achievementId;

    /**
     * 是否完成(默认为0否 1是)
     */
    private Integer isCompleted;

    /**
     * 当前进度(默认为0)
     */
    private Integer completionProgress;
} 
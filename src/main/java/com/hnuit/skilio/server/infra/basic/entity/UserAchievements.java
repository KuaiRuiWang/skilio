package com.hnuit.skilio.server.infra.basic.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import java.io.Serializable;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.Accessors;

/**
 * <p>
 * 用户成就进度表
 * </p>
 *
 * @author author
 * @since 2025-04-04
 */
@Data
@EqualsAndHashCode(callSuper = false)
@Accessors(chain = true)
@TableName("user_achievements")
public class UserAchievements implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 用户成就ID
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

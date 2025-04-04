package com.hnuit.skilio.server.infra.basic.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.baomidou.mybatisplus.annotation.IdType;
import java.time.LocalDateTime;
import com.baomidou.mybatisplus.annotation.TableId;
import java.io.Serializable;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.Accessors;

/**
 * <p>
 * 成就定义表
 * </p>
 *
 * @author author
 * @since 2025-04-04
 */
@Data
@EqualsAndHashCode(callSuper = false)
@Accessors(chain = true)
@TableName("achievements")
public class Achievements implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 成就ID
     */
    @TableId(value = "id", type = IdType.AUTO)
    private Long id;

    /**
     * 成就名称
     */
    private String name;

    /**
     * 图标路径
     */
    private String iconUrl;

    /**
     * 详细描述
     */
    private String description;

    /**
     * 成就完成条件
     */
    private Integer unlockConditions;

    /**
     * 奖励技能币
     */
    private Integer skillcoinReward;

    /**
     * 启用状态
     */
    private Integer status;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;


}

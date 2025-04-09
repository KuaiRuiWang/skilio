package com.hnuit.skilio.server.web.admin.pojo.dto;

import lombok.Data;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Size;

/**
 * 成就数据传输对象
 */
@Data
public class AchievementDTO {
    /**
     * 成就ID，新增时不需要，更新时必须
     */
    private Long id;

    /**
     * 成就名称
     */
    @NotBlank(message = "成就名称不能为空")
    @Size(min = 2, max = 50, message = "成就名称长度应在2-50个字符之间")
    private String name;

    /**
     * 图标路径
     */
    private String iconUrl;

    /**
     * 详细描述
     */
    @NotBlank(message = "成就描述不能为空")
    private String description;

    /**
     * 成就完成条件
     */
    @NotNull(message = "成就完成条件不能为空")
    private Integer unlockConditions;

    /**
     * 奖励技能币
     */
    @NotNull(message = "奖励技能币不能为空")
    private Integer skillcoinReward;

    /**
     * 启用状态: 0-禁用 1-启用
     */
    @NotNull(message = "启用状态不能为空")
    private Integer status;
} 
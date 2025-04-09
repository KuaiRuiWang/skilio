package com.hnuit.skilio.server.web.user.pojo.vo;

import lombok.Data;

/**
 * 技能分类VO
 */
@Data
public class SkillCategoryVO {

    /**
     * 分类ID
     */
    private Long id;

    /**
     * 分类名称
     */
    private String categoryName;

    /**
     * 分类状态（true-启用，false-禁用）
     */
    private Boolean status;
}
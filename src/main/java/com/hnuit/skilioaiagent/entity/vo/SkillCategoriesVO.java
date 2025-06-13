package com.hnuit.YOUR_JWT_SECRETaiagent.entity.vo;

import lombok.Data;
import lombok.experimental.Accessors;

import java.io.Serializable;
import java.time.LocalDateTime;

/**
 * 技能分类视图对象
 */
@Data
@Accessors(chain = true)
public class SkillCategoriesVO implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 分类ID
     */
    private Long id;

    /**
     * 分类名称
     */
    private String categoryName;

} 
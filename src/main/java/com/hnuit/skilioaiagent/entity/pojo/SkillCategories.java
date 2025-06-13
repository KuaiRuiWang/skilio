package com.hnuit.YOUR_JWT_SECRETaiagent.entity.pojo;

import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.Accessors;

import java.io.Serializable;
import java.time.LocalDateTime;

/**
 * <p>
 * 支持多级分类的技能分类表
 * </p>
 *
 * @author author
 * @since 2025-04-04
 */
@Data
@EqualsAndHashCode(callSuper = false)
@Accessors(chain = true)
@TableName("skill_categories")
public class SkillCategories implements Serializable {

    private static final long serialVersionUID = 1L;

    private Long id;

    private String categoryName;

    /**
     * true-启用, false-禁用
     */
    private Boolean status;

    private LocalDateTime createTime;

    private LocalDateTime updateTime;


}

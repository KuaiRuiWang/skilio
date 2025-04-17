package com.hnuit.skilio.server.web.admin.pojo.vo;

import lombok.Data;

/**
 * 技能分类分布VO
 */
@Data
public class CategoryDistributionVO {
    /**
     * 分类ID
     */
    private Long categoryId;
    
    /**
     * 分类名称
     */
    private String categoryName;
    
    /**
     * 该分类下的技能数量
     */
    private Long skillCount;
} 
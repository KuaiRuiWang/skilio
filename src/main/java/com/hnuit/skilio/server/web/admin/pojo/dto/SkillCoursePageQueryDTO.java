package com.hnuit.skilio.server.web.admin.pojo.dto;

import lombok.Data;

/**
 * 技能查询条件DTO类
 */
@Data
public class SkillCoursePageQueryDTO {
    
    /**
     * 当前页码
     */
    private Integer page = 1;
    
    /**
     * 每页条数
     */
    private Integer pageSize = 8;
    
    /**
     * 搜索关键词
     */
    private String searchQuery;
    
    /**
     * 技能类型：teach(我能教), learn(想学习)
     */
    private String skillType;
    
    /**
     * 分类ID
     */
    private Long categoryId;
    
    /**
     * 状态：pending(待审核), approved(已通过), rejected(已拒绝)
     */
    private String skillStatus;
    
    /**
     * 日期范围开始
     */
    private String startDate;
    
    /**
     * 日期范围结束
     */
    private String endDate;
    
    /**
     * 最低价格
     */
    private Integer minPrice;
    
    /**
     * 最高价格
     */
    private Integer maxPrice;
} 
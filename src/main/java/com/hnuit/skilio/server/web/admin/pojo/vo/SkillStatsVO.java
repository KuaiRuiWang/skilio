package com.hnuit.skilio.server.web.admin.pojo.vo;

import lombok.Data;

import java.util.List;
import java.util.Map;

/**
 * 技能统计VO类
 */
@Data
public class SkillStatsVO {
    
    /**
     * 总技能数
     */
    private Integer totalSkills;
    
    /**
     * 活跃技能数
     */
    private Integer activeSkills;
    
    /**
     * 待审核技能数
     */
    private Integer pendingSkills;
    
    /**
     * 我能教技能数
     */
    private Integer teachSkills;
    
    /**
     * 想学习技能数
     */
    private Integer learnSkills;
    
    /**
     * 热门分类统计
     */
    private List<Map<String, Object>> topCategories;
    
    /**
     * 平均评分
     */
    private Double avgRating;
    
    /**
     * 今日新增技能数
     */
    private Integer newSkillsToday;
} 
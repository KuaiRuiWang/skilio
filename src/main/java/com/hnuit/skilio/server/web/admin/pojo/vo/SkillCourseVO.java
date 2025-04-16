package com.hnuit.skilio.server.web.admin.pojo.vo;

import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

/**
 * 技能课程VO类，用于前端展示
 */
@Data
public class SkillCourseVO {
    
    /**
     * 技能ID
     */
    private Long id;
    
    /**
     * 技能名称
     */
    private String title;
    
    /**
     * 技能封面图
     */
    private String cover;
    
    /**
     * 技能类型：teach-我能教, learn-想学习
     */
    private String type;
    
    /**
     * 技能分类名称
     */
    private String category;
    
    /**
     * 技能分类ID
     */
    private Long categoryId;
    
    /**
     * 创建者ID
     */
    private Long creatorId;
    
    /**
     * 创建者名称
     */
    private String creator;
    
    /**
     * 创建者头像
     */
    private String creatorAvatar;
    
    /**
     * 状态：pending-待审核, approved-已通过, rejected-已拒绝
     */
    private String status;
    
    /**
     * 技能币价格
     */
    private BigDecimal price;
    
    /**
     * 创建时间
     */
    private String createTime;
    
    /**
     * 技能描述
     */
    private String description;
    
    /**
     * 浏览次数
     */
    private Integer viewCount;
    
    /**
     * 标签列表
     */
    private List<String> tags;
    
    /**
     * 评分(0-5)
     */
    private String rating;
    
    /**
     * 评论数量
     */
    private Integer reviewCount;
} 
package com.hnuit.skilio.server.web.admin.pojo.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

/**
 * 技能课程DTO类，用于接收前端传递的数据
 */
@Data
public class SkillCourseDTO {
    
    /**
     * 技能ID，编辑时必传
     */
    private Long id;
    
    /**
     * 技能名称
     */
    private String title;
    
    /**
     * 技能封面图URL
     */
    private String cover;
    
    /**
     * 技能类型：teach-我能教, learn-想学习
     */
    private String type;
    
    /**
     * 技能分类ID
     */
    private Long categoryId;
    
    /**
     * 技能币价格
     */
    private BigDecimal price;
    
    /**
     * 技能描述
     */
    private String description;
    
    /**
     * 状态：pending-待审核, approved-已通过, rejected-已拒绝
     */
    private String status;
    
    /**
     * 关联用户ID，新增时由系统自动设置为当前用户
     */
    private Long userId;
    
    /**
     * 是否在线课程
     */
    private Boolean isOnline;
    
    /**
     * 地点
     */
    private String location;
} 
package com.hnuit.skilio.server.web.admin.pojo.vo;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * 活动VO对象
 */
@Data
public class ActivityVO {
    /**
     * 活动ID
     */
    private String id;
    
    /**
     * 活动类型
     * user_register: 用户注册
     * skill_publish: 技能发布
     * order_created: 订单创建
     * skill_update: 技能更新
     */
    private String type;
    
    /**
     * 活动标题
     */
    private String title;
    
    /**
     * 活动时间
     */
    private LocalDateTime time;
    
    /**
     * 关联用户名
     */
    private String userName;
    
    /**
     * 关联技能名称
     */
    private String skillName;
    
    /**
     * 关联金额
     */
    private BigDecimal amount;
} 
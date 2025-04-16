package com.hnuit.skilio.server.web.admin.pojo.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

/**
 * 技能批量操作DTO类
 */
@Data
public class SkillBatchOperationDTO {
    
    /**
     * 技能ID列表
     */
    private List<Long> ids;
    
    /**
     * 操作类型：approve(批量通过), reject(批量拒绝), delete(批量删除),
     * category(批量分类), price(批量调整价格)
     */
    private String operationType;
    
    /**
     * 拒绝理由，批量拒绝时必传
     */
    private String rejectReason;
    
    /**
     * 分类ID，批量设置分类时必传
     */
    private Long categoryId;
    
    /**
     * 价格调整模式：fixed(固定值), percentage(百分比)
     */
    private String priceAdjustMode;
    
    /**
     * 价格调整值
     */
    private BigDecimal priceAdjustValue;
} 
package com.hnuit.skilio.server.web.admin.pojo.dto;

import lombok.Data;

/**
 * 日志查询参数DTO类
 */
@Data
public class LogQueryDTO {
    
    /**
     * 搜索关键字
     */
    private String searchQuery;
    
    /**
     * 操作类型
     */
    private String operationType;
    
    /**
     * 操作模块
     */
    private String module;
    
    /**
     * 操作人ID
     */
    private String operator;
    
    /**
     * 开始日期
     */
    private String startDate;
    
    /**
     * 结束日期
     */
    private String endDate;
    
    /**
     * IP地址
     */
    private String ipAddress;
    
    /**
     * 当前页码
     */
    private Integer page = 1;
    
    /**
     * 每页数量
     */
    private Integer pageSize = 10;
} 
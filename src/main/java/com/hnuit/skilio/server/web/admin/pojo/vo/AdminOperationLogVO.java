package com.hnuit.skilio.server.web.admin.pojo.vo;

import lombok.Data;

import java.time.LocalDateTime;

/**
 * 管理员操作日志VO类
 */
@Data
public class AdminOperationLogVO {
    
    /**
     * 日志ID
     */
    private Long id;
    
    /**
     * 操作时间
     */
    private String time;
    
    /**
     * 操作类型
     */
    private String type;
    
    /**
     * 操作类型名称
     */
    private String typeName;
    
    /**
     * 操作模块
     */
    private String module;
    
    /**
     * 操作人ID
     */
    private Long operatorId;
    
    /**
     * 操作人名称
     */
    private String operatorName;
    
    /**
     * 操作人头像
     */
    private String operatorAvatar;
    
    /**
     * 操作内容
     */
    private String content;
    
    /**
     * IP地址
     */
    private String ip;
    
    /**
     * 请求参数
     */
    private String requestParams;
    
    /**
     * 响应结果
     */
    private String responseResult;
} 
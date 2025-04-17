package com.hnuit.skilio.server.web.admin.pojo.entity;

import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * 管理员操作日志实体类
 */
@Data
@TableName("admin_operation_logs")
public class AdminOperationLog {
    
    /**
     * 日志ID（雪花算法）
     */
    @TableId
    private Long id;
    
    /**
     * 管理员ID
     */
    private Long adminId;
    
    /**
     * 管理员名称
     */
    private String adminName;
    
    /**
     * 管理员头像
     */
    private String adminAvatar;
    
    /**
     * 操作类型(add/edit/delete/login/import/export/system)
     */
    private String operationType;
    
    /**
     * 操作类型名称
     */
    private String typeName;
    
    /**
     * 操作模块
     */
    private String operationModule;
    
    /**
     * 操作内容
     */
    private String operationContent;
    
    /**
     * IP地址
     */
    private String ipAddress;
    
    /**
     * 操作时间
     */
    private LocalDateTime operationTime;
    
    /**
     * 请求参数
     */
    private String requestParams;
    
    /**
     * 响应结果
     */
    private String responseResult;
} 
package com.hnuit.skilio.server.web.admin.pojo.dto;

import lombok.Data;

import java.io.Serializable;

/**
 * 员工分页查询DTO
 */
@Data
public class EmployeePageQueryDTO implements Serializable {

    //员工姓名
    private String name;

    //页码
    private int page;

    //每页显示记录数
    private int pageSize;
    
    //账号状态：0-停用, 1-启用
    private Integer status;
    
    //权限等级：0-超级管理员, 1-普通管理员, 2-员工
    private Integer permissionLevel;

    // 最大权限级别(用于权限控制)
    private Integer maxPermissionLevel;

    // 员工ID(用于权限控制)
    private Long employeeId;

}

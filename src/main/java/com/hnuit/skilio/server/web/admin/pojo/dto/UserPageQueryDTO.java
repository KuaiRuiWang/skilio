package com.hnuit.skilio.server.web.admin.pojo.dto;

import lombok.Data;

import java.io.Serializable;

/**
 * 用户分页查询DTO
 */
@Data
public class UserPageQueryDTO implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 页码
     */
    private Integer page;

    /**
     * 每页记录数
     */
    private Integer pageSize;

    /**
     * 用户名
     */
    private String name;

    /**
     * 邮箱
     */
    private String email;

    /**
     * 手机号
     */
    private String phone;

    /**
     * 性别
     */
    private String sex;

    /**
     * 账号状态
     */
    private String status;

    /**
     * 注册开始日期
     */
    private String beginTime;

    /**
     * 注册结束日期
     */
    private String endTime;
} 
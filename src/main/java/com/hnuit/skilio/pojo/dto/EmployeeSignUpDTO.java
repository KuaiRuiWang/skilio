package com.hnuit.skilio.pojo.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Data
public class EmployeeSignUpDTO implements Serializable {

    /**
     * 用户名
     */
    private String username;
    /**
     * 姓名
     */
    private String name;
    /**
     * 密码
     */
    private String password;
    /**
     * 手机号
     */
    private String phone;
    /**
     * 邮箱
     */
    private String email;
    /**
     * 性别
     */
    private String sex;

    /**
     * 账号状态：0-停用, 1-启用
     */
    private Integer status;

    /**
     * 权限等级：0-超级管理员, 1-普通管理员, 2-员工
     */
    @JsonProperty("permission_level")
    private Integer permissionLevel;
}

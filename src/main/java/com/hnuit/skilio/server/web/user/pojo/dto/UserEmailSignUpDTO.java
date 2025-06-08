package com.hnuit.skilio.server.web.user.pojo.dto;

import lombok.Data;
import java.io.Serializable;

/**
 * 网页端用户邮箱注册DTO
 */
@Data
public class UserEmailSignUpDTO implements Serializable {
    private String username;       // 用户名
    private String password;       // 密码
    private String name;           // 姓名
    private String email;          // 邮箱
    private String sex;            // 性别
    private String phone;          // 手机号(可选)
    private Long verificationId;   // 验证码ID，从发送验证码接口获取
    private String verificationCode; // 用户输入的验证码
} 
package com.hnuit.skilio.server.web.wxUser.pojo.dto;

import lombok.Data;

import java.io.Serializable;

@Data
public class UserSignInByEmailDTO implements Serializable {
    private String username;
    private String password;
    private String name;
    private String email;
    private String sex;
    private String phone;
    private Long verificationId;
    private String verificationCode;
} 
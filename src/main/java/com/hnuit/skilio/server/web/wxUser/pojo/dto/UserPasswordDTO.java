package com.hnuit.skilio.server.web.wxUser.pojo.dto;

import lombok.Data;

@Data
public class UserPasswordDTO {
    private String oldPassword;
    private String newPassword;
    private Long verificationId;
    private String verificationCode;
}

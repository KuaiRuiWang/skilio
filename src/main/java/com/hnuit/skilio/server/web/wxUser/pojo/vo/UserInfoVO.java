package com.hnuit.skilio.server.web.wxUser.pojo.vo;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class UserInfoVO {
    private String id;
    private String username;
    private String name;
    private String sex;
    private String phone;
    private String email;
    private String idNumber;
    private String avatar;
    private LocalDateTime createTime;
}

package com.hnuit.skilio.server.web.wxUser.pojo.vo;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class UserInfoVO {

    /**
     * 主键ID
     */
    private Long id;

    /**
     * 真实姓名
     */
    private String name;

    /**
     * 平台唯一昵称
     */
    private String username;

    /**
     * 加密手机号
     */
    private String phone;

    /**
     * 加密邮箱
     */
    private String email;


    /**
     * 性别
     */
    private String sex;

    /**
     * 加密身份证号
     */
    private String idNumber;

    /**
     * 头像云存储路径
     */
    private String avatarUrl;

    /**
     * 简介内容
     */
    private String bio;

    /**
     * 地理位置
     */
    private String location;

    /**
     * 个人主页URL
     */
    private String personalUrl;

}

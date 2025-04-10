package com.hnuit.skilio.server.web.admin.pojo.vo;

import lombok.Data;

import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

/**
 * 用户信息VO
 */
@Data
public class UserVO implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 主键ID
     */
    private Long id;

    /**
     * 微信开放ID
     */
    private String openid;

    /**
     * 真实姓名
     */
    private String name;

    /**
     * 密码
     */
    private String password;

    /**
     * 平台唯一昵称
     */
    private String username;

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
     * 身份证号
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

    /**
     * 账号状态
     */
    private String status;

    /**
     * 最后在线时间戳
     */
    private Long lastOnline;

    /**
     * 注册时间
     */
    private LocalDateTime createTime;

    /**
     * 最后更新时间
     */
    private LocalDateTime updateTime;

    /**
     * 技能币余额
     */
    private BigDecimal skillcoinBalance;

    /**
     * 教授课程数量
     */
    private Integer teachCount;

    /**
     * 学习课程数量
     */
    private Integer learnCount;

    /**
     * 已认证的技能数量
     */
    private Integer skillCount;

    /**
     * 用户成就列表
     */
    private List<UserAchievementVO> achievements;
} 
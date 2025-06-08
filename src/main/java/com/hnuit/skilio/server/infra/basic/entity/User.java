package com.hnuit.skilio.server.infra.basic.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.baomidou.mybatisplus.annotation.IdType;
import java.time.LocalDateTime;
import com.baomidou.mybatisplus.annotation.TableId;
import java.io.Serializable;

import lombok.*;
import lombok.experimental.Accessors;

/**
 * <p>
 * 用户表（存储用户核心信息）
 * </p>
 *
 * @author author
 * @since 2025-04-04
 */
@Data
@EqualsAndHashCode(callSuper = false)
@Accessors(chain = true)
@TableName("user")
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class User implements Serializable {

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
     * 加密密码
     */
    private String password;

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

    /**
     * 账号状态
     */
    private String status;

    /**
     * 用户类型（WEB_USER:网页用户, MOBILE_USER:移动端用户, ADMIN:管理员）
     * 暂时注释掉，数据库中可能没有该字段
     */
    // private String userType;

    /**
     * 微信昵称
     * 暂时注释掉，数据库中可能没有该字段
     */
    // private String nickName;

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


}

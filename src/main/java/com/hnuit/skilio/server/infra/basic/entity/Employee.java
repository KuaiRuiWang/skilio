package com.hnuit.skilio.server.infra.basic.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import java.time.LocalDateTime;
import java.io.Serializable;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.Accessors;

/**
 * <p>
 * 员工信息表，存储账号、权限及基础信息
 * </p>
 *
 * @author author
 * @since 2025-04-04
 */
@Data
@EqualsAndHashCode(callSuper = false)
@Accessors(chain = true)
@TableName("employee")
public class Employee implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 主键ID，自增
     */
    @TableId(value = "id", type = IdType.AUTO)
    private Long id;

    /**
     * 用户名（唯一，用于登录）
     */
    private String username;

    /**
     * 员工姓名
     */
    private String name;

    /**
     * 加密后的密码（哈希值）
     */
    private String password;

    /**
     * 手机号（唯一，允许NULL）
     */
    private String phone;

    /**
     * 邮箱（唯一，允许NULL）
     */
    private String email;

    /**
     * 性别：男/女/其他
     */
    private String sex;

    /**
     * 账号状态：0-停用, 1-启用
     */
    private Integer status;

    /**
     * 权限等级：0-超级管理员, 1-普通管理员, 2-员工（示例，按业务定义）
     */
    private Integer permissionLevel;

    /**
     * 创建时间（自动填充）
     */
    private LocalDateTime createTime;

    /**
     * 最后更新时间（自动更新）
     */
    private LocalDateTime updateTime;

    /**
     * 创建人ID（引用本表id，允许NULL表示系统创建）
     */
    private Long createUser;

    /**
     * 最后更新人ID（引用本表id，允许NULL）
     */
    private Long updateUser;


}

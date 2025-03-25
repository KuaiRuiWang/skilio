package com.hnuit.skilio.server.infra.basic.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

/**
 * 街道实体类，对应数据库中的street表
 */
@Data
@TableName("street")
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Street implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 街道ID，主键
     */
    @TableId(value = "id", type = IdType.AUTO)
    private Integer id;
    
    /**
     * 街道名称
     */
    private String name;
    
    /**
     * 所属区域ID
     */
    private Integer pid;
} 
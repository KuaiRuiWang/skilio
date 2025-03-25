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
 * 省份实体类，对应数据库中的province表
 */
@Data
@TableName("province")
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Province implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 省份ID，主键
     */
    @TableId(value = "id", type = IdType.AUTO)
    private Integer id;
    
    /**
     * 省份名称
     */
    private String name;
} 
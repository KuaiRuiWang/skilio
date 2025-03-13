package com.hnuit.skilio.server.web.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;

import com.hnuit.skilio.pojo.entity.User;
import org.apache.ibatis.annotations.Mapper;

/**
 * 用户Mapper接口，用于操作用户表
 */
@Mapper
public interface UserMapper extends BaseMapper<User> {
}
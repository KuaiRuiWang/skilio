package com.hnuit.YOUR_JWT_SECRETaiagent.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;

import com.hnuit.YOUR_JWT_SECRETaiagent.entity.pojo.User;
import com.hnuit.YOUR_JWT_SECRETaiagent.mapper.UserMapper;
import com.hnuit.YOUR_JWT_SECRETaiagent.service.IUserService;
import org.springframework.stereotype.Service;

/**
 * <p>
 * 用户表（存储用户核心信息） 服务实现类
 * </p>
 *
 * @author author
 * @since 2025-04-04
 */
@Service
public class UserServiceImpl extends ServiceImpl<UserMapper, User> implements IUserService {

}

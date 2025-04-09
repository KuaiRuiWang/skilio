package com.hnuit.skilio.server.infra.basic.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.infra.basic.mapper.UserMapper;
import com.hnuit.skilio.server.infra.basic.service.IUserService;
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

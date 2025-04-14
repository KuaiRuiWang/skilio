package com.winter.infra.basic.service.impl;

import com.winter.infra.basic.entity.User;
import com.winter.infra.basic.mapper.UserMapper;
import com.winter.infra.basic.service.IUserService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.springframework.stereotype.Service;

/**
 * <p>
 * 用户表（存储用户核心信息） 服务实现类
 * </p>
 *
 * @author author
 * @since 2025-04-14
 */
@Service
public class UserServiceImpl extends ServiceImpl<UserMapper, User> implements IUserService {

}

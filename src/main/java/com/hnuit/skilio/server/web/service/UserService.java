package com.hnuit.skilio.server.web.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.hnuit.skilio.pojo.dto.UserLoginDTO;
import com.hnuit.skilio.pojo.entity.User;

/**
 * 用户服务接口，提供用户相关的业务逻辑操作
 */
public interface UserService extends IService<User> {
    User login(UserLoginDTO userLoginDTO);
}
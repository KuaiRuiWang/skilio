package com.hnuit.skilio.server.web.user.service.impl;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONObject;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.hnuit.skilio.common.constant.MessageConstant;
import com.hnuit.skilio.common.constant.WxConstant;
import com.hnuit.skilio.common.exception.EmployeeException;
import com.hnuit.skilio.common.exception.LoginFailedException;
import com.hnuit.skilio.common.properties.WeChatProperties;
import com.hnuit.skilio.common.utils.HttpClientUtil;
import com.hnuit.skilio.common.utils.PasswordEncryption;
import com.hnuit.skilio.pojo.dto.UserLoginDTO;
import com.hnuit.skilio.pojo.dto.UserSignInDTO;
import com.hnuit.skilio.pojo.dto.WxUserLoginDTO;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.infra.basic.mapper.UserMapper;

import com.hnuit.skilio.server.infra.basic.service.UserService;
import com.hnuit.skilio.server.web.user.service.UserDomainService;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;


import javax.annotation.Resource;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

/**
 * 用户服务实现类，实现用户相关的业务逻辑
 */
@Service
public class UserDomainServiceImpl  implements UserDomainService {


    //密码加密密钥
    @Value("${skilio.passwordEncryption.encryptionKey}")
    private String encryptionKey;

    @Resource
    private UserService userService;


    @Override
    public User login(UserLoginDTO userLoginDTO) {
        if(!userLoginDTO.getUsername().isEmpty()){
            User user = userService.lambdaQuery().eq(User::getUsername, userLoginDTO.getUsername()).one();
            checkPassword(userLoginDTO.getPassword(),user.getPassword());
            return user;
        }else if(!userLoginDTO.getPhone().isEmpty()){
            User user = userService.lambdaQuery().eq(User::getPhone, userLoginDTO.getPhone()).one();
            checkPassword(userLoginDTO.getPassword(),user.getPassword());
            return user;
        }else if(!userLoginDTO.getEmail().isEmpty()){
            User user = userService.lambdaQuery().eq(User::getEmail, userLoginDTO.getEmail()).one();
            checkPassword(userLoginDTO.getPassword(),user.getPassword());
            return user;
        }
        return null;
    }

    @Override
    public void signUp(UserSignInDTO userSignInDTO) {
        User user = new User();
        BeanUtils.copyProperties(userSignInDTO,user);
        String encrypt = PasswordEncryption.encrypt(user.getPassword(), encryptionKey);
        user.setPassword(encrypt);
        userService.save(user);
    }

    private void checkPassword(String loginPassword, String dataBasePassword) {
        String decrypt = PasswordEncryption.decrypt(dataBasePassword, encryptionKey);
        if (!loginPassword.equals(decrypt)){
            throw new EmployeeException("密码错误");
        }
    }

}
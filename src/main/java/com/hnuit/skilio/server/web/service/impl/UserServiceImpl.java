package com.hnuit.skilio.server.web.service.impl;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONObject;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;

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
import com.hnuit.skilio.pojo.entity.User;
import com.hnuit.skilio.server.web.mapper.UserMapper;
import com.hnuit.skilio.server.web.service.UserService;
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
public class UserServiceImpl extends ServiceImpl<UserMapper, User> implements UserService {

    //微信服务接口地址
    public static final String WX_LOGIN="https://api.weixin.qq.com/sns/jscode2session";

    //密码加密密钥
    @Value("${skilio.passwordEncryption.encryptionKey}")
    private String encryptionKey;

    @Resource
    private UserMapper userMapper;

    @Resource
    private WeChatProperties weChatProperties;

    /**
     * 微信登录
     * @param wxUserLoginDTO
     * @return
     */
    @Override
    public User wxLogin(WxUserLoginDTO wxUserLoginDTO) {
        //调用微信接口获取当前用户的openid
        String openId = getOpenId(wxUserLoginDTO.getCode());
        //判断openid是否为空，为空抛出业务异常
        if(openId==null){
            throw new LoginFailedException(MessageConstant.LOGIN_FAILED);
        }
        //判断当前用户是否为新用户
        QueryWrapper<User> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("openid", openId);
        User user = this.getOne(queryWrapper);
        // 如果用户不存在，则自动注册
        if (user == null) {
            user=User.builder()
                    .openid(openId)
                    .createTime(LocalDateTime.now()).build();
            this.save(user);
        }
        return user;
    }

    @Override
    public User login(UserLoginDTO userLoginDTO) {
        if(!userLoginDTO.getUsername().isEmpty()){
            User user = this.lambdaQuery().eq(User::getUsername, userLoginDTO.getUsername()).one();
            checkPassword(userLoginDTO.getPassword(),user.getPassword());
            return user;
        }else if(!userLoginDTO.getPhone().isEmpty()){
            User user = this.lambdaQuery().eq(User::getPhone, userLoginDTO.getPhone()).one();
            checkPassword(userLoginDTO.getPassword(),user.getPassword());
            return user;
        }else if(!userLoginDTO.getEmail().isEmpty()){
            User user = this.lambdaQuery().eq(User::getEmail, userLoginDTO.getEmail()).one();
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
        this.save(user);
    }

    private void checkPassword(String loginPassword, String dataBasePassword) {
        String decrypt = PasswordEncryption.decrypt(dataBasePassword, encryptionKey);
        if (!loginPassword.equals(decrypt)){
            throw new EmployeeException("密码错误");
        }
    }

    /**
     * 获取openid
     * @param code
     * @return openid
     */
    private String getOpenId(String code) {
        Map<String, String> map = new HashMap<>();
        map.put(WxConstant.APP_ID,weChatProperties.getAppid());
        map.put(WxConstant.SECRET,weChatProperties.getSecret());
        map.put(WxConstant.JS_CODE,code);
        map.put(WxConstant.GRANT_TYPE,WxConstant.GRANT_TYPE_VALUES_OF_AUTHORIZATION_CODE);
        String json = HttpClientUtil.doGet(WX_LOGIN, map);
        JSONObject jsonObject = JSON.parseObject(json);
        return jsonObject.getString(WxConstant.OPEN_ID);
    }
}
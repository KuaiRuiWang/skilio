package com.hnuit.skilio.server.web.service.impl;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONObject;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;

import com.hnuit.skilio.common.constant.MessageConstant;
import com.hnuit.skilio.common.constant.WxConstant;
import com.hnuit.skilio.common.exception.LoginFailedException;
import com.hnuit.skilio.common.properties.WeChatProperties;
import com.hnuit.skilio.common.utils.HttpClientUtil;
import com.hnuit.skilio.pojo.dto.UserLoginDTO;
import com.hnuit.skilio.pojo.entity.User;
import com.hnuit.skilio.server.web.mapper.UserMapper;
import com.hnuit.skilio.server.web.service.UserService;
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

    @Resource
    private UserMapper userMapper;

    @Resource
    private WeChatProperties weChatProperties;

    /**
     * 微信登录
     * @param userLoginDTO
     * @return
     */
    @Override
    public User login(UserLoginDTO userLoginDTO) {
        //调用微信接口获取当前用户的openid
        String openId = getOpenId(userLoginDTO.getCode());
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
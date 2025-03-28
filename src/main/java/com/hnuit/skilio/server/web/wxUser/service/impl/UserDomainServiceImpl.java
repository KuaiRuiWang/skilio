package com.hnuit.skilio.server.web.wxUser.service.impl;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONObject;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.hnuit.skilio.common.constant.MessageConstant;
import com.hnuit.skilio.common.constant.WxConstant;

import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.common.exception.LoginFailedException;
import com.hnuit.skilio.common.properties.WeChatProperties;
import com.hnuit.skilio.common.utils.HttpClientUtil;

import com.hnuit.skilio.common.utils.PasswordEncryption;
import com.hnuit.skilio.pojo.dto.AndroidLoginDTO;
import com.hnuit.skilio.pojo.dto.WxUserLoginDTO;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.infra.basic.service.UserService;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.UserInfoDTO;
import com.hnuit.skilio.server.web.wxUser.service.UserDomainService;
import lombok.extern.slf4j.Slf4j;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.DigestUtils;

import javax.annotation.Resource;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

/**
 * 用户服务实现类，实现用户相关的业务逻辑
 */
@Service("wxUserDomainService")
@Slf4j
public class UserDomainServiceImpl  implements UserDomainService {

    //微信服务接口地址
    public static final String WX_LOGIN="https://api.weixin.qq.com/sns/jscode2session";

    @Value("${skilio.passwordEncryption.encryptionKey}")
    private String encryptionKey;

    @Resource
    private UserService userService;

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
        log.info("openid:{}",openId);
        //判断openid是否为空，为空抛出业务异常
        if(openId==null){
            throw new LoginFailedException(MessageConstant.LOGIN_FAILED);
        }
        //判断当前用户是否为新用户
        QueryWrapper<User> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("openid", openId);
        User user = userService.getOne(queryWrapper);
        // 如果用户不存在，则自动注册
        if (user == null) {
            user=User.builder()
                    .openid(openId)
                    .createTime(LocalDateTime.now()).build();
            userService.save(user);
        }
        return user;
    }

    @Override
    public User getUserInfo(Long useId) {
        return userService.getById(useId);
    }

    @Override
    public void updateUserInfo(UserInfoDTO userInfoDTO) {
        User user = new User();
        BeanUtils.copyProperties(userInfoDTO,user);
        log.info("拷贝后{}",user);
        QueryWrapper<User> queryWrapper = new QueryWrapper<User>().eq("id", BaseContext.getCurrentId());
        userService.update(user,queryWrapper);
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

    @Override
    public User androidLogin(AndroidLoginDTO androidLoginDTO) {
        // 参数校验
        if (androidLoginDTO.getUsername() == null || androidLoginDTO.getPassword() == null) {
            throw new LoginFailedException("用户名或密码不能为空");
        }

        // 查询用户
        QueryWrapper<User> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("username", androidLoginDTO.getUsername());
        User user = userService.getOne(queryWrapper);
        // 用户不存在
        if (user == null) {
            throw new LoginFailedException("用户名或密码错误");
        }

        // 密码校验
        String encodedPassword = PasswordEncryption.decrypt(user.getPassword(), encryptionKey);
        if (!encodedPassword.equals(androidLoginDTO.getPassword())) {
            throw new LoginFailedException("用户名或密码错误");
        }

        // 更新登录时间
        user.setCreateTime(LocalDateTime.now());
        userService.updateById(user);

        return user;
    }

}
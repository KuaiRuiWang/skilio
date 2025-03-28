package com.hnuit.skilio.server.web.wxUser.service;

import com.hnuit.skilio.pojo.dto.AndroidLoginDTO;
import com.hnuit.skilio.pojo.dto.UserLoginDTO;
import com.hnuit.skilio.pojo.dto.UserSignInDTO;
import com.hnuit.skilio.pojo.dto.WxUserLoginDTO;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.UserInfoDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.UserInfoVO;

/**
 * 用户服务接口，提供用户相关的业务逻辑操作
 */
public interface UserDomainService{
    User wxLogin(WxUserLoginDTO wxUserLoginDTO);

    User getUserInfo(Long useId);

    void updateUserInfo(UserInfoDTO userInfoDTO);

    /**
     * 安卓端用户登录
     * @param androidLoginDTO 安卓端登录参数
     * @return User 用户信息
     */
    User androidLogin(AndroidLoginDTO androidLoginDTO);
}
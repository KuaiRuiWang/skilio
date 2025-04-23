package com.hnuit.skilio.server.web.user.service;

import com.hnuit.skilio.pojo.dto.UserLoginDTO;
import com.hnuit.skilio.pojo.dto.UserSignInDTO;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.web.user.pojo.vo.NavbarInfoVO;

/**
 * 用户服务接口，提供用户相关的业务逻辑操作
 */
public interface UserDomainService {

    User login(UserLoginDTO userLoginDTO);

    void signUp(UserSignInDTO userSignInDTO);
    
    /**
     * 获取导航栏所需用户信息
     * 
     * @return 导航栏用户信息VO
     */
    NavbarInfoVO getNavbarInfo();
}
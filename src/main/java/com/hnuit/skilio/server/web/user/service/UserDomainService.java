package com.hnuit.skilio.server.web.user.service;

import com.hnuit.skilio.pojo.dto.UserLoginDTO;
import com.hnuit.skilio.pojo.dto.UserSignInDTO;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.web.user.pojo.dto.UserEmailSignUpDTO;
import com.hnuit.skilio.server.web.user.pojo.vo.NavbarInfoVO;
import com.hnuit.skilio.server.web.user.pojo.vo.UserProfileVO;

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

    /**
     * 根据用户ID获取用户主页信息
     *
     * @param userId 用户ID
     * @return 用户主页信息VO
     */
    UserProfileVO getUserProfile(Long userId);
    
    /**
     * 网页端用户邮箱注册
     * @param userEmailSignUpDTO 邮箱注册参数
     * @return 注册成功的用户对象
     */
    User signUpByEmail(UserEmailSignUpDTO userEmailSignUpDTO);
}
package com.hnuit.skilio.server.web.wxUser.service;

import com.hnuit.skilio.pojo.dto.AndroidLoginDTO;
import com.hnuit.skilio.pojo.dto.WxUserLoginDTO;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.UserInfoDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.UserPasswordDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.UserSignInByEmailDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.UserDetailedInfoVO;
import org.springframework.web.multipart.MultipartFile;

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

    UserDetailedInfoVO getUseDetailedInfo(Long useId);

    void update(User user);

    void updatePassword(UserPasswordDTO userPasswordDTO);
    
    /**
     * 邮箱注册
     * @param userSignInByEmailDTO 邮箱注册参数
     * @return User 用户信息
     */
    User signInByEmail(UserSignInByEmailDTO userSignInByEmailDTO);

    /**
     * 更新用户头像
     * @param file 头像文件
     * @return 头像URL
     */
    String updateAvatar(MultipartFile file);
}
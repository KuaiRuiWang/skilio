package com.hnuit.skilio.server.web.wxUser.service.impl;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONObject;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.hnuit.skilio.common.constant.JwtClaimsConstant;
import com.hnuit.skilio.common.constant.MessageConstant;
import com.hnuit.skilio.common.constant.WxConstant;

import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.common.exception.LoginFailedException;
import com.hnuit.skilio.common.properties.WeChatProperties;
import com.hnuit.skilio.common.utils.HttpClientUtil;

import com.hnuit.skilio.common.utils.PasswordEncryption;
import com.hnuit.skilio.common.utils.StringEmptyAsNullUtil;
import com.hnuit.skilio.pojo.dto.AndroidLoginDTO;
import com.hnuit.skilio.pojo.dto.WxUserLoginDTO;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.infra.basic.entity.VerificationCodes;
import com.hnuit.skilio.server.infra.basic.service.IVerificationCodesService;
import com.hnuit.skilio.server.infra.basic.service.IUserService;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.UserInfoDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.UserPasswordDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.UserSignInByEmailDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.UserDetailedInfoVO;
import com.hnuit.skilio.server.web.wxUser.service.UserDomainService;
import lombok.extern.slf4j.Slf4j;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import javax.annotation.Resource;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

import com.hnuit.skilio.common.exception.UpdateFailedException;
import com.hnuit.skilio.common.exception.UserNotFoundException;
import com.hnuit.skilio.common.exception.PasswordIncorrectException;
import com.hnuit.skilio.common.exception.VerificationCodeException;
import com.hnuit.skilio.common.exception.FileException;
import com.hnuit.skilio.common.utils.MinIOUtils;
import com.hnuit.skilio.common.utils.uuid.UUID;

/**
 * 用户服务实现类，实现用户相关的业务逻辑
 */
@Service("wxUserDomainService")
@Slf4j
public class UserDomainServiceImpl implements UserDomainService {

    //微信服务接口地址
    public static final String WX_LOGIN="https://api.weixin.qq.com/sns/jscode2session";

    @Value("${skilio.passwordEncryption.encryptionKey}")
    private String encryptionKey;

    @Value("${skilio.minio.endpoint}")
    private String minioEndpoint;
    
    @Value("${skilio.minio.bucketName}")
    private String minioBucketName;

    @Resource
    private IUserService userService;

    @Resource
    private IVerificationCodesService verificationCodesService;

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
        // 处理DTO中的空字符串
        StringEmptyAsNullUtil.convertEmptyStringsToNull(userInfoDTO);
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

    @Override
    public UserDetailedInfoVO getUseDetailedInfo(Long useId) {
        return null;
    }

    @Override
    public void update(User user) {
        // 处理空字符串转为null
        StringEmptyAsNullUtil.convertEmptyStringsToNull(user);
        boolean isUpdate = userService.updateById(user);
        if (!isUpdate) {
            throw new UpdateFailedException(MessageConstant.UPDATE_FAILED);
        }
    }

    @Override
    public void updatePassword(UserPasswordDTO userPasswordDTO) {
        User user = userService.getOne(new QueryWrapper<User>().eq("id", BaseContext.getCurrentId()));
        if (user == null) {
            throw new UserNotFoundException(MessageConstant.USER_NOT_FOUND);
        }else if(!userPasswordDTO.getOldPassword().equals(PasswordEncryption.decrypt(user.getPassword(),encryptionKey))){
            throw new PasswordIncorrectException(MessageConstant.OLD_PASSWORD_ERROR);
        }
        VerificationCodes verificationCodes = verificationCodesService.getById(userPasswordDTO.getVerificationId());
        if (verificationCodes == null) {
            throw new VerificationCodeException(MessageConstant.VERIFICATION_CODE_NOT_FOUND);
        } else if (verificationCodes.getExpiresTime().isBefore(LocalDateTime.now())) {
            throw new VerificationCodeException(MessageConstant.VERIFICATION_CODE_EXPIRED);
        } else if (!verificationCodes.getVerificationCode().equals(userPasswordDTO.getVerificationCode())) {
            throw new VerificationCodeException(MessageConstant.VERIFICATION_CODE_ERROR);
        } else if (!verificationCodes.getEmail().equals(user.getEmail())) {
           throw new VerificationCodeException(MessageConstant.VERIFICATION_CODE_EMAIL_MISMATCH);
        }
        user.setPassword(PasswordEncryption.encrypt(userPasswordDTO.getNewPassword(), encryptionKey));
        userService.updateById(user);
    }

    /**
     * 邮箱注册
     * @param userSignInByEmailDTO 邮箱注册参数
     * @return User 用户信息
     */
    @Override
    public User signInByEmail(UserSignInByEmailDTO userSignInByEmailDTO) {
        // 参数校验
        if (userSignInByEmailDTO.getEmail() == null || userSignInByEmailDTO.getPassword() == null) {
            throw new LoginFailedException("邮箱或密码不能为空");
        }
        
        // 验证码校验
        if (userSignInByEmailDTO.getVerificationId() == null || userSignInByEmailDTO.getVerificationCode() == null) {
            throw new VerificationCodeException("验证码信息不完整");
        }
        
        // 查询验证码
        VerificationCodes verificationCode = verificationCodesService.getById(userSignInByEmailDTO.getVerificationId());
        if (verificationCode == null) {
            throw new VerificationCodeException("验证码不存在");
        }
        
        // 验证码校验
        if (!verificationCode.getVerificationCode().equals(userSignInByEmailDTO.getVerificationCode())) {
            throw new VerificationCodeException("验证码错误");
        }
        
        // 验证码过期校验
        if (verificationCode.getExpiresTime().isBefore(LocalDateTime.now())) {
            throw new VerificationCodeException("验证码已过期");
        }
        
        // 检查邮箱是否已被注册
        QueryWrapper<User> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("email", userSignInByEmailDTO.getEmail());
        User existingUser = userService.getOne(queryWrapper);
        if (existingUser != null) {
            throw new LoginFailedException("该邮箱已被注册");
        }
        
        // 检查用户名是否已被注册
        if (userSignInByEmailDTO.getUsername() != null) {
            QueryWrapper<User> usernameQuery = new QueryWrapper<>();
            usernameQuery.eq("username", userSignInByEmailDTO.getUsername());
            User userWithSameUsername = userService.getOne(usernameQuery);
            if (userWithSameUsername != null) {
                throw new LoginFailedException("该用户名已被使用");
            }
        }
        
        // 创建用户对象
        User user = new User();
        BeanUtils.copyProperties(userSignInByEmailDTO, user);
        
        // 加密密码
        user.setPassword(PasswordEncryption.encrypt(userSignInByEmailDTO.getPassword(), encryptionKey));
        user.setCreateTime(LocalDateTime.now());
        user.setStatus("ACTIVE");
        
        // 保存用户
        userService.save(user);
        
        // 删除验证码记录
        verificationCodesService.removeById(userSignInByEmailDTO.getVerificationId());
        
        return user;
    }

    @Override
    public String updateAvatar(MultipartFile file) {
        try {
            // 1. 校验文件类型
            if (file == null || file.isEmpty()) {
                throw new FileException(MessageConstant.UPLOAD_FAILED);
            }
            
            String contentType = file.getContentType();
            if (contentType == null || (!contentType.startsWith("image/"))) {
                throw new FileException(MessageConstant.ILLEGAL_FILE_TYPE);
            }
            
            // 2. 构建文件名和存储路径
            String originalFilename = file.getOriginalFilename();
            String suffix = "";
            if (originalFilename != null && originalFilename.contains(".")) {
                suffix = originalFilename.substring(originalFilename.lastIndexOf("."));
            }
            
            String fileName = UUID.randomUUID() + suffix;
            String avatarPath = "avatar/" + fileName;
            
            // 3. 确保avatar目录存在
            if (!MinIOUtils.isFolderExist(MinIOUtils.bucketName, "avatar/")) {
                MinIOUtils.createDir(MinIOUtils.bucketName, "avatar/");
            }
            
            // 4. 上传文件到MinIO
            MinIOUtils.uploadFile(MinIOUtils.bucketName, file, avatarPath, file.getContentType());
            
            // 5. 生成访问URL - 使用配置文件中的参数构建URL
            String avatarUrl = minioEndpoint + "/" + minioBucketName + "/" + avatarPath;
            
            // 6. 更新用户头像信息
            Long userId = BaseContext.getCurrentId();
            User user = new User();
            user.setId(userId);
            user.setAvatarUrl(avatarUrl);
            userService.updateById(user);
            
            return avatarUrl;
        } catch (Exception e) {
            log.error("上传头像失败", e);
            throw new FileException(MessageConstant.UPLOAD_FAILED);
        }
    }

}
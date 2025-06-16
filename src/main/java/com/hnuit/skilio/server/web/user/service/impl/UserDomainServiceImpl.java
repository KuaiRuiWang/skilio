package com.hnuit.skilio.server.web.user.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.common.exception.BusinessException;
import com.hnuit.skilio.common.exception.EmployeeException;
import com.hnuit.skilio.common.exception.LoginFailedException;
import com.hnuit.skilio.common.exception.VerificationCodeException;
import com.hnuit.skilio.common.utils.PasswordEncryption;
import com.hnuit.skilio.pojo.dto.UserLoginDTO;
import com.hnuit.skilio.pojo.dto.UserSignInDTO;

import com.hnuit.skilio.server.infra.basic.entity.ChatMessage;
import com.hnuit.skilio.server.infra.basic.entity.Leaderboard;
import com.hnuit.skilio.server.infra.basic.entity.SkillcoinBalances;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.infra.basic.entity.VerificationCodes;
import com.hnuit.skilio.server.infra.basic.mapper.UserMapper;
import com.hnuit.skilio.server.infra.basic.service.IChatMessageService;
import com.hnuit.skilio.server.infra.basic.service.ILeaderboardService;
import com.hnuit.skilio.server.infra.basic.service.ISkillcoinBalancesService;
import com.hnuit.skilio.server.infra.basic.service.IUserService;
import com.hnuit.skilio.server.infra.basic.service.IVerificationCodesService;
import com.hnuit.skilio.server.web.user.pojo.dto.UserEmailSignUpDTO;
import com.hnuit.skilio.server.web.user.pojo.vo.NavbarInfoVO;
import com.hnuit.skilio.server.web.user.pojo.vo.UserProfileVO;
import com.hnuit.skilio.server.web.user.service.UserDomainService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;
import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * 用户服务实现类，实现用户相关的业务逻辑
 */
@Slf4j
@Service("webUserDomainService")
public class UserDomainServiceImpl implements UserDomainService {

    // 密码加密密钥
    @Value("${skilio.passwordEncryption.encryptionKey}")
    private String encryptionKey;

    // 默认头像URL
    private static final String DEFAULT_AVATAR_URL = "https://img1.baidu.com/it/u=2714783938,820933587&fm=253&fmt=auto&app=120&f=JPEG?w=500&h=500";

    @Resource
    private IUserService userService;

    @Resource
    private UserMapper userMapper;

    @Resource
    private ISkillcoinBalancesService skillcoinBalancesService;

    @Resource
    private IChatMessageService chatMessageService;

    @Resource
    private ILeaderboardService leaderboardService;

    @Resource
    private IVerificationCodesService verificationCodesService;

    /**
     * 获取当前用户ID（用于缓存key生成）
     */
    public Long getCurrentUserId() {
        return BaseContext.getCurrentId();
    }

    public User login(UserLoginDTO userLoginDTO) {
        if (!userLoginDTO.getUsername().isEmpty()) {
            User user = userService.lambdaQuery().eq(User::getUsername, userLoginDTO.getUsername()).one();
            checkPassword(userLoginDTO.getPassword(), user.getPassword());
            return user;
        } else if (!userLoginDTO.getPhone().isEmpty()) {
            User user = userService.lambdaQuery().eq(User::getPhone, userLoginDTO.getPhone()).one();
            checkPassword(userLoginDTO.getPassword(), user.getPassword());
            return user;
        } else if (!userLoginDTO.getEmail().isEmpty()) {
            User user = userService.lambdaQuery().eq(User::getEmail, userLoginDTO.getEmail()).one();
            checkPassword(userLoginDTO.getPassword(), user.getPassword());
            return user;
        }
        return null;
    }

    public void signUp(UserSignInDTO userSignInDTO) {
        User user = new User();
        BeanUtils.copyProperties(userSignInDTO, user);
        String encrypt = PasswordEncryption.encrypt(user.getPassword(), encryptionKey);
        user.setPassword(encrypt);
        // 设置默认头像
        if (user.getAvatarUrl() == null || user.getAvatarUrl().trim().isEmpty()) {
            user.setAvatarUrl(DEFAULT_AVATAR_URL);
        }
        userService.save(user);
    }

    private void checkPassword(String loginPassword, String dataBasePassword) {
        String decrypt = PasswordEncryption.decrypt(dataBasePassword, encryptionKey);
        if (!loginPassword.equals(decrypt)) {
            throw new EmployeeException("密码错误");
        }
    }

    /**
     * 获取导航栏所需用户信息
     *
     * @return 导航栏用户信息VO
     */
    @Override
    @Cacheable(value = "userNavbar", key = "#root.target.getCurrentUserId()")
    public NavbarInfoVO getNavbarInfo() {
        Long userId = BaseContext.getCurrentId();
        log.info("从数据库查询用户 {} 的导航栏信息（缓存未命中）", userId);

        // 1. 查询用户基本信息
        User user = userService.getById(userId);
        if (user == null) {
            log.error("用户 {} 不存在", userId);
            throw new BusinessException("用户不存在");
        }

        // 2. 查询用户技能币余额
        LambdaQueryWrapper<SkillcoinBalances> balanceQueryWrapper = new LambdaQueryWrapper<>();
        balanceQueryWrapper.eq(SkillcoinBalances::getUserId, userId);
        SkillcoinBalances balanceAccount = skillcoinBalancesService.getOne(balanceQueryWrapper);

        // 3. 查询用户未读消息数
        LambdaQueryWrapper<ChatMessage> messageQueryWrapper = new LambdaQueryWrapper<>();
        messageQueryWrapper.eq(ChatMessage::getToUserId, userId);
        long unreadMessageCount = chatMessageService.count(messageQueryWrapper);

        // 4. 构建返回对象
        NavbarInfoVO navbarInfoVO = NavbarInfoVO.builder()
                .userId(userId)
                .username(user.getUsername())
                .name(user.getName())
                .avatar(user.getAvatarUrl())
                .bio(user.getBio())
                .skillCoinBalance(balanceAccount != null ? balanceAccount.getSkillcoinBalance().intValue() : 0)
                .unreadMessageCount((int) unreadMessageCount)
                .build();

        log.info("用户 {} 导航栏信息查询完成，数据已缓存到Redis", userId);
        return navbarInfoVO;
    }

    /**
     * 根据用户ID获取用户主页信息
     *
     * @param userId 用户ID
     * @return 用户主页信息VO
     */
    @Override
    @Cacheable(value = "userProfile", key = "#userId")
    public UserProfileVO getUserProfile(Long userId) {
        log.info("从数据库查询用户 {} 的主页信息（缓存未命中）", userId);

        // 1. 参数校验
        if (userId == null) {
            log.error("用户ID不能为空");
            throw new BusinessException("用户ID不能为空");
        }

        // 2. 查询用户基本信息
        User user = userService.getById(userId);
        if (user == null) {
            log.error("用户 {} 不存在", userId);
            throw new BusinessException("用户不存在");
        }

        // 3. 查询用户排行榜信息（包含已教课程数和已学课程数）
        LambdaQueryWrapper<Leaderboard> leaderboardQueryWrapper = new LambdaQueryWrapper<>();
        leaderboardQueryWrapper.eq(Leaderboard::getUserId, userId);
        Leaderboard leaderboard = leaderboardService.getOne(leaderboardQueryWrapper);

        // 4. 查询用户技能币余额
        LambdaQueryWrapper<SkillcoinBalances> balanceQueryWrapper = new LambdaQueryWrapper<>();
        balanceQueryWrapper.eq(SkillcoinBalances::getUserId, userId);
        SkillcoinBalances balanceAccount = skillcoinBalancesService.getOne(balanceQueryWrapper);

        // 5. 构建返回对象
        UserProfileVO userProfileVO = UserProfileVO.builder()
                .userId(userId)
                .username(user.getUsername())
                .name(user.getName())
                .avatarUrl(user.getAvatarUrl())
                .bio(user.getBio())
                .location(user.getLocation())
                .personalUrl(user.getPersonalUrl())
                .sex(user.getSex())
                .status(user.getStatus())
                .taughtCourseCount(leaderboard != null ? leaderboard.getTeachCount() : 0)
                .learnedCourseCount(leaderboard != null ? leaderboard.getLearnCount() : 0)
                .skillCoinBalance(balanceAccount != null ? balanceAccount.getSkillcoinBalance().intValue() : 0)
                .createTime(user.getCreateTime())
                .lastOnline(user.getLastOnline())
                .build();

        log.info("用户 {} 主页信息查询完成，数据已缓存到Redis", userId);
        return userProfileVO;
    }

    /**
     * 网页端用户邮箱注册
     * 
     * @param userEmailSignUpDTO 邮箱注册参数
     * @return 注册成功的用户对象
     */
    @Override
    public User signUpByEmail(UserEmailSignUpDTO userEmailSignUpDTO) {
        // 参数校验
        if (userEmailSignUpDTO.getEmail() == null || userEmailSignUpDTO.getPassword() == null) {
            throw new LoginFailedException("邮箱或密码不能为空");
        }

        // 验证码校验
        if (userEmailSignUpDTO.getVerificationId() == null || userEmailSignUpDTO.getVerificationCode() == null) {
            throw new VerificationCodeException("验证码信息不完整");
        }

        // 查询验证码
        VerificationCodes verificationCode = verificationCodesService.getById(userEmailSignUpDTO.getVerificationId());
        if (verificationCode == null) {
            throw new VerificationCodeException("验证码不存在");
        }

        // 验证码校验
        if (!verificationCode.getVerificationCode().equals(userEmailSignUpDTO.getVerificationCode())) {
            throw new VerificationCodeException("验证码错误");
        }

        // 验证码过期校验
        if (verificationCode.getExpiresTime().isBefore(LocalDateTime.now())) {
            throw new VerificationCodeException("验证码已过期");
        }

        // 邮箱匹配校验
        if (!verificationCode.getEmail().equals(userEmailSignUpDTO.getEmail())) {
            throw new VerificationCodeException("验证码与邮箱不匹配");
        }

        // 检查邮箱是否已被注册
        QueryWrapper<User> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("email", userEmailSignUpDTO.getEmail());
        User existingUser = userMapper.selectOne(queryWrapper);
        if (existingUser != null) {
            throw new LoginFailedException("该邮箱已被注册");
        }

        // 检查用户名是否已被注册
        if (userEmailSignUpDTO.getUsername() != null) {
            QueryWrapper<User> usernameQuery = new QueryWrapper<>();
            usernameQuery.eq("username", userEmailSignUpDTO.getUsername());
            User userWithSameUsername = userMapper.selectOne(usernameQuery);
            if (userWithSameUsername != null) {
                throw new LoginFailedException("该用户名已被使用");
            }
        }

        // 创建用户对象
        User user = new User();
        BeanUtils.copyProperties(userEmailSignUpDTO, user);

        // 加密密码
        user.setPassword(PasswordEncryption.encrypt(userEmailSignUpDTO.getPassword(), encryptionKey));
        user.setCreateTime(LocalDateTime.now());
        user.setStatus("ACTIVE");
        // user.setUserType("WEB_USER"); // 暂时移除userType设置，数据库中可能没有该字段

        // 设置默认头像
        user.setAvatarUrl(DEFAULT_AVATAR_URL);

        // 保存用户
        userMapper.insert(user);

        // 删除验证码记录
        verificationCodesService.removeById(userEmailSignUpDTO.getVerificationId());

        return user;
    }

    /**
     * 清除用户相关缓存
     * 当用户信息发生变更时调用
     *
     * @param userId 用户ID
     */
    @CacheEvict(value = { "userNavbar", "userProfile" }, key = "#userId")
    public void evictUserCache(Long userId) {
        log.info("清除用户 {} 的缓存", userId);
    }

    /**
     * 清除当前用户的导航栏缓存
     */
    @CacheEvict(value = "userNavbar", key = "#root.target.getCurrentUserId()")
    public void evictCurrentUserNavbarCache() {
        Long userId = getCurrentUserId();
        log.info("清除当前用户 {} 的导航栏缓存", userId);
    }
}
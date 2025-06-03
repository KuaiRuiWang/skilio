package com.hnuit.skilio.server.web.user.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.common.exception.BusinessException;
import com.hnuit.skilio.common.exception.EmployeeException;
import com.hnuit.skilio.common.utils.PasswordEncryption;
import com.hnuit.skilio.pojo.dto.UserLoginDTO;
import com.hnuit.skilio.pojo.dto.UserSignInDTO;

import com.hnuit.skilio.server.infra.basic.entity.ChatMessage;
import com.hnuit.skilio.server.infra.basic.entity.Leaderboard;
import com.hnuit.skilio.server.infra.basic.entity.SkillcoinBalances;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.infra.basic.service.IChatMessageService;
import com.hnuit.skilio.server.infra.basic.service.ILeaderboardService;
import com.hnuit.skilio.server.infra.basic.service.ISkillcoinBalancesService;
import com.hnuit.skilio.server.infra.basic.service.IUserService;
import com.hnuit.skilio.server.web.user.pojo.vo.NavbarInfoVO;
import com.hnuit.skilio.server.web.user.pojo.vo.UserProfileVO;
import com.hnuit.skilio.server.web.user.service.UserDomainService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;
import java.math.BigDecimal;

/**
 * 用户服务实现类，实现用户相关的业务逻辑
 */
@Slf4j
@Service("webUserDomainService")
public class UserDomainServiceImpl implements UserDomainService {

    // 密码加密密钥
    @Value("${skilio.passwordEncryption.encryptionKey}")
    private String encryptionKey;

    @Resource
    private IUserService userService;

    @Resource
    private ISkillcoinBalancesService skillcoinBalancesService;

    @Resource
    private IChatMessageService chatMessageService;

    @Resource
    private ILeaderboardService leaderboardService;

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
    public NavbarInfoVO getNavbarInfo() {
        Long userId = BaseContext.getCurrentId();
        log.info("获取用户 {} 的导航栏信息", userId);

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

        log.info("获取用户 {} 的导航栏信息成功: {}", userId, navbarInfoVO);
        return navbarInfoVO;
    }

    /**
     * 根据用户ID获取用户主页信息
     *
     * @param userId 用户ID
     * @return 用户主页信息VO
     */
    @Override
    public UserProfileVO getUserProfile(Long userId) {
        log.info("获取用户 {} 的主页信息", userId);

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

        log.info("获取用户 {} 的主页信息成功: {}", userId, userProfileVO);
        return userProfileVO;
    }
}
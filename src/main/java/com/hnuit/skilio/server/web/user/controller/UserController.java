package com.hnuit.skilio.server.web.user.controller;

import com.hnuit.skilio.common.constant.JwtClaimsConstant;
import com.hnuit.skilio.common.properties.JwtProperties;
import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.common.utils.JwtUtil;
import com.hnuit.skilio.pojo.dto.UserLoginDTO;
import com.hnuit.skilio.pojo.dto.UserSignInDTO;
import com.hnuit.skilio.pojo.vo.UserLoginVO;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.web.user.pojo.dto.UserEmailSignUpDTO;
import com.hnuit.skilio.server.web.user.pojo.vo.NavbarInfoVO;
import com.hnuit.skilio.server.web.user.pojo.vo.UserProfileVO;
import com.hnuit.skilio.server.web.user.service.UserDomainService;
import io.swagger.annotations.Api;
import io.swagger.annotations.ApiOperation;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;

import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import javax.servlet.http.HttpServletRequest;
import java.util.HashMap;

/**
 * <p>
 * 用户控制器
 * </p>
 * 
 * @author Gemini
 */
@Slf4j
@Tag(name = "网页端用户管理", description = "网页端用户相关接口")
@Api(tags = "用户接口")
@RestController("webUserController")
@RequestMapping("/api/v1/users")
public class UserController {

    @Resource
    private UserDomainService userDomainService;

    @Resource
    private JwtProperties jwtProperties;

    /**
     * 获取导航栏信息
     * 
     * @return 导航栏用户信息VO
     */
    @GetMapping("/navbar")
    @ApiOperation(value = "获取导航栏信息", notes = "获取当前登录用户的导航栏信息，包括用户ID、用户名、头像、技能币余额和未读消息数")
    public Result<NavbarInfoVO> getNavbarInfo() {
        log.info("【缓存】开始获取导航栏信息");
        long startTime = System.currentTimeMillis();

        NavbarInfoVO navbarInfo = userDomainService.getNavbarInfo();

        long endTime = System.currentTimeMillis();
        log.info("【缓存】导航栏信息获取完成，耗时: {}ms", endTime - startTime);
        return Result.success(navbarInfo);
    }

    /**
     * 根据用户ID获取用户主页信息
     *
     * @param userId 用户ID
     * @return 用户主页信息VO
     */
    @GetMapping("/profile/{userId}")
    @ApiOperation(value = "获取用户主页信息", notes = "根据用户ID获取用户主页信息，包括用户基本信息、已教课程数、已学课程数、技能币余额等")
    public Result<UserProfileVO> getUserProfile(
            @Parameter(name = "userId", description = "用户ID") @PathVariable("userId") Long userId) {
        log.info("【缓存】开始获取用户 {} 的主页信息", userId);
        long startTime = System.currentTimeMillis();

        UserProfileVO userProfile = userDomainService.getUserProfile(userId);

        long endTime = System.currentTimeMillis();
        log.info("【缓存】用户 {} 主页信息获取完成，耗时: {}ms", userId, endTime - startTime);
        return Result.success(userProfile);
    }

    @Operation(summary = "网页端用户登录", description = "网页端用户登录")
    @PostMapping("/login")
    public Result<UserLoginVO> login(
            @Parameter(name = "userLoginDTO", description = "网页端用户登录参数") @RequestBody UserLoginDTO userLoginDTO) {
        User user = userDomainService.login(userLoginDTO);
        log.info("用户登录成功{}", user);
        // 生成jwt令牌
        HashMap<String, Object> claims = new HashMap<>();
        claims.put(JwtClaimsConstant.USER_ID, user.getId());
        String jwt = JwtUtil.createJWT(jwtProperties.getUserSecretKey(), jwtProperties.getUserTtl(), claims);
        // 封装VO
        UserLoginVO userLoginVO = UserLoginVO.builder()
                .id(user.getId())
                .name(user.getName())
                .token(jwt)
                .build();
        log.info("用户登录成功返回{}", userLoginVO);
        return Result.success(userLoginVO);
    }

    @Operation(summary = "网页端用户注册", description = "网页端用户注册")
    @PostMapping("/signUp")
    public Result<String> signIn(
            @Parameter(name = "userSignInDTO", description = "网页端用户注册参数") @RequestBody UserSignInDTO userSignInDTO) {
        userDomainService.signUp(userSignInDTO);
        return Result.success();
    }

    @Operation(summary = "网页端用户邮箱注册", description = "通过邮箱验证码进行用户注册")
    @PostMapping("/signUpByEmail")
    public Result<UserLoginVO> signUpByEmail(
            @Parameter(name = "userEmailSignUpDTO", description = "网页端用户邮箱注册参数") @RequestBody UserEmailSignUpDTO userEmailSignUpDTO) {
        log.info("邮箱注册: {}", userEmailSignUpDTO);

        // 调用服务层方法完成注册
        User user = userDomainService.signUpByEmail(userEmailSignUpDTO);

        // 生成JWT令牌
        HashMap<String, Object> claims = new HashMap<>();
        claims.put(JwtClaimsConstant.USER_ID, user.getId());
        String jwt = JwtUtil.createJWT(jwtProperties.getUserSecretKey(), jwtProperties.getUserTtl(), claims);

        // 封装返回VO
        UserLoginVO userLoginVO = UserLoginVO.builder()
                .id(user.getId())
                .name(user.getName())
                .token(jwt)
                .build();

        log.info("邮箱注册成功返回: {}", userLoginVO);
        return Result.success(userLoginVO);
    }

    @GetMapping("/testToken")
    public Result<String> testToken() {
        return Result.success("Token可用通过认证");
    }
}

package com.hnuit.skilio.server.web.user.controller;

import com.hnuit.skilio.common.constant.JwtClaimsConstant;
import com.hnuit.skilio.common.properties.JwtProperties;
import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.common.utils.JwtUtil;
import com.hnuit.skilio.pojo.dto.UserLoginDTO;
import com.hnuit.skilio.pojo.dto.UserSignInDTO;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.pojo.vo.UserLoginVO;
import com.hnuit.skilio.server.infra.basic.service.UserService;
import com.hnuit.skilio.server.web.user.service.UserDomainService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import java.util.HashMap;

@Slf4j
@Tag(name = "网页端用户管理", description = "网页端用户相关接口")
@RestController("userController")
@RequestMapping("/user/user")
public class UserController {

    @Resource
    private UserDomainService userDomainService;

    @Resource
    private JwtProperties jwtProperties;

    @Operation(summary = "网页端用户登录", description = "网页端用户登录")
    @PostMapping("/login")
    public Result<UserLoginVO> login(
            @Parameter(name = "userLoginDTO", description = "网页端用户登录参数")
            @RequestBody UserLoginDTO userLoginDTO) {
        User user= userDomainService.login(userLoginDTO);
        log.info("用户登录成功{}", user);
        //生成jwt令牌
        HashMap<String, Object> claims = new HashMap<>();
        claims.put(JwtClaimsConstant.USER_ID,user.getId());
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
            @Parameter(name = "userSignInDTO", description = "网页端用户注册参数")
            @RequestBody UserSignInDTO userSignInDTO){
        userDomainService.signUp(userSignInDTO);
        return Result.success();
    }



    @GetMapping("/testToken")
    public Result<String> testToken(){
        return Result.success("Token可用通过认证");
    }
}

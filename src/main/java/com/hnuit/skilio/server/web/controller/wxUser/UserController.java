package com.hnuit.skilio.server.web.controller.wxUser;

import com.hnuit.skilio.common.constant.JwtClaimsConstant;
import com.hnuit.skilio.common.properties.JwtProperties;
import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.common.utils.JwtUtil;
import com.hnuit.skilio.pojo.dto.UserLoginDTO;
import com.hnuit.skilio.pojo.entity.User;
import com.hnuit.skilio.pojo.vo.UserLoginVO;
import com.hnuit.skilio.server.web.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import java.util.HashMap;

@Slf4j
@Tag(name = "微信用户管理", description = "微信用户相关接口")
@RestController("wxUserLoginController")
@RequestMapping("/wxUser/user")
public class UserController {

    @Resource
    private UserService userService;

    @Autowired
    private JwtProperties jwtProperties;

    @Operation(summary = "微信用户登录", description = "根据code获取微信用户openid")
    @PostMapping("/login")
    public Result<UserLoginVO> login(
            @Parameter(name = "userLoginDTO", description = "微信用户登录参数") @RequestBody UserLoginDTO userLoginDTO) {
        log.info("微信用户登录{}", userLoginDTO);
        // 微信登入
        User user=userService.login(userLoginDTO);
        log.info("微信用户登录成功{}", user);
        //生成jwt令牌
        HashMap<String, Object> claims = new HashMap<>();
        claims.put(JwtClaimsConstant.USER_ID,user.getId());
        String jwt = JwtUtil.createJWT(jwtProperties.getUserSecretKey(), jwtProperties.getUserTtl(), claims);
        // 封装VO
        UserLoginVO userLoginVO = UserLoginVO.builder()
                .id(user.getId())
                .openid(user.getOpenid())
                .token(jwt)
                .build();
        log.info("微信用户登录成功返回{}", userLoginVO);
        return Result.success(userLoginVO);
    }

    @GetMapping("/testToken")
    public Result<String> testToken(){
        return Result.success("Token可用通过认证");
    }
}

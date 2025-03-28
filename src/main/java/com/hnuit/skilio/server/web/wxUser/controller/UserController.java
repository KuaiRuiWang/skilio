package com.hnuit.skilio.server.web.wxUser.controller;

import com.hnuit.skilio.common.constant.JwtClaimsConstant;
import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.common.properties.JwtProperties;
import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.common.utils.JwtUtil;
import com.hnuit.skilio.pojo.dto.AndroidLoginDTO;
import com.hnuit.skilio.pojo.dto.WxUserLoginDTO;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.pojo.vo.WxUserLoginVO;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.UserInfoDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.UserInfoVO;
import com.hnuit.skilio.server.web.wxUser.service.UserDomainService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.BeanUtils;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import java.util.HashMap;
import java.util.prefs.BackingStoreException;

@Slf4j
@Tag(name = "微信用户管理", description = "微信用户相关接口")
@RestController("wxUserController")
@RequestMapping("/wxUser/user")
public class UserController {

    @Resource
    private UserDomainService userDomainService;

    @Resource
    private JwtProperties jwtProperties;

    /**
     * 微信用户登录
     * @param wxUserLoginDTO
     * @return WxUserLoginVO
     */
    @Operation(summary = "微信用户登录", description = "根据code获取微信用户openid")
    @PostMapping("/login")
    public Result<WxUserLoginVO> login(
            @Parameter(name = "userLoginDTO", description = "微信用户登录参数") @RequestBody WxUserLoginDTO wxUserLoginDTO) {
        //log.info("微信用户登录{}", wxUserLoginDTO);
        // 微信登入
        User user=userDomainService.wxLogin(wxUserLoginDTO);
        //log.info("微信用户登录成功{}", user);
        //生成jwt令牌
        HashMap<String, Object> claims = new HashMap<>();
        claims.put(JwtClaimsConstant.USER_ID,user.getId());
        String jwt = JwtUtil.createJWT(jwtProperties.getWxSecretKey(), jwtProperties.getWxTtl(), claims);
        // 封装VO
        WxUserLoginVO wxUserLoginVO = WxUserLoginVO.builder()
                .id(user.getId())
                .openid(user.getOpenid())
                .token(jwt)
                .build();
        log.info("微信用户登录成功返回{}", wxUserLoginVO);
        return Result.success(wxUserLoginVO);
    }

    /**
     * 获取微信用户登入状态
     * @return String
     */
    @GetMapping("/getLogin")
    @Operation(summary = "获取微信用户登入状态", description = "获取微信用户登入状态")
    public Result<String> getLogin(){
        return Result.success("已登入");
    }

    /**
     * 获取微信用户信息
     * @return UserInfoVO
     */
    @Operation(summary = "获取微信用户信息", description = "获取微信用户信息")
    @GetMapping("/getUserInfo")
    public Result<UserInfoVO> getUserInfo(){
        Long useId = BaseContext.getCurrentId();
        //log.info("微信用户登入ID：{}", useId);
        User user = userDomainService.getUserInfo(useId);
        UserInfoVO userInfoVO = new UserInfoVO();
        BeanUtils.copyProperties(user,userInfoVO);
        userInfoVO.setId(user.getId().toString()); // 手动转换为字符串
        log.info("微信用户信息：{}", userInfoVO);
        return Result.success(userInfoVO);
    }

    /**
     * 更新微信用户信息
     * @param userInfoDTO
     * @return String
     */
    @Operation(summary = "更新微信用户信息", description = "更新微信用户信息")
    @PutMapping("/updateUserInfo")
    public Result<String> updateUserInfo(@RequestBody UserInfoDTO userInfoDTO){
        log.info("微信用户信息：{}", userInfoDTO);
        userDomainService.updateUserInfo(userInfoDTO);
        return Result.success("更新成功");
    }

    @GetMapping("/testToken")
    public Result<String> testToken(){
        return Result.success("Token可用通过认证");
    }

    /**
     * 安卓端用户登录
     * @param androidLoginDTO 安卓端登录参数
     * @return WxUserLoginVO
     */
    @Operation(summary = "安卓端用户登录", description = "安卓端账号密码登录")
    @PostMapping("/android-login")
    public Result<WxUserLoginVO> androidLogin(
            @Parameter(name = "androidLoginDTO", description = "安卓端登录参数") 
            @RequestBody AndroidLoginDTO androidLoginDTO) {
        log.info("安卓端用户登录{}", androidLoginDTO);
        
        // 安卓端登录
        User user = userDomainService.androidLogin(androidLoginDTO);
        log.info("安卓端用户登录成功{}", user);
        
        // 生成jwt令牌
        HashMap<String, Object> claims = new HashMap<>();
        claims.put(JwtClaimsConstant.USER_ID, user.getId());
        String jwt = JwtUtil.createJWT(jwtProperties.getWxSecretKey(), jwtProperties.getWxTtl(), claims);
        
        // 封装VO
        WxUserLoginVO wxUserLoginVO = WxUserLoginVO.builder()
                .id(user.getId())
                .openid(user.getOpenid())
                .token(jwt)
                .build();
                
        log.info("安卓端用户登录成功返回{}", wxUserLoginVO);
        return Result.success(wxUserLoginVO);
    }
}

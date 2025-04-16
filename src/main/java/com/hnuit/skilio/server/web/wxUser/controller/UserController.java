package com.hnuit.skilio.server.web.wxUser.controller;

import com.hnuit.skilio.common.constant.JwtClaimsConstant;
import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.common.properties.JwtProperties;
import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.common.utils.JwtUtil;
import com.hnuit.skilio.pojo.dto.AndroidLoginDTO;
import com.hnuit.skilio.pojo.dto.UserSignInDTO;
import com.hnuit.skilio.pojo.dto.WxUserLoginDTO;
import com.hnuit.skilio.pojo.vo.WxUserLoginVO;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.UserInfoDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.UserPasswordDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.UserSignInByEmailDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.UserDetailedInfoVO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.UserInfoVO;
import com.hnuit.skilio.server.web.wxUser.service.UserDomainService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.BeanUtils;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import javax.annotation.Resource;
import java.util.HashMap;

@Slf4j
@Tag(name = "微信用户管理", description = "微信用户相关接口")
@RestController("wxUserController")
@RequestMapping("/wxUser/user")
public class UserController {

    @Resource(name = "wxUserDomainService")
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
        WxUserLoginVO wxUserLoginVO = createWxUserLoginVO(user);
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

    /**
     * 更新用户信息
     * @param user
     * @return String
     */
    @Operation(summary = "更新用户信息", description = "更新信用户信息")
    @PutMapping("/update")
    public Result<String> update(@RequestBody User user){
        user.setId(BaseContext.getCurrentId());
        log.info("update用户信息：{}",user);
        userDomainService.update(user);
        return Result.success("更新成功");
    }


    /**
     * 修改密码接口
     * @param userPasswordDTO
     * @return String
     */
    @Operation(summary = "修改密码接口", description = "修改密码接口")
    @PostMapping("/updatePassword")
    public Result<String> updatePassword(@RequestBody UserPasswordDTO userPasswordDTO){
        userDomainService.updatePassword(userPasswordDTO);
        return Result.success("修改成功");
    }


    @Operation(summary = "修改头像", description = "修改头像")
    @PostMapping("/updateAvatar")
    public Result<String> updateAvatar(@RequestParam("file") MultipartFile file){
        log.info("修改头像，文件大小: {}", file.getSize());
        String avatarUrl = userDomainService.updateAvatar(file);
        return Result.success(avatarUrl);
    }

    /**
     * 测试token
     * @return String
     */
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

        // 生成jwt令牌
        WxUserLoginVO wxUserLoginVO = createWxUserLoginVO(user);

        log.info("安卓端用户登录成功返回{}", wxUserLoginVO);
        return Result.success(wxUserLoginVO);
    }

    @Operation(summary = "获取用户详细信息", description = "获取用户详细信息")
    @GetMapping("/getUseDetailedInfo")
    public Result<UserDetailedInfoVO> getUseDetailedInfo(){
        Long useId = BaseContext.getCurrentId();
        UserDetailedInfoVO userDetailedInfoVO = userDomainService.getUseDetailedInfo(useId);
        return Result.success(userDetailedInfoVO);
    }


    @Operation(summary = "移动端用户邮箱注册", description = "移动端用户邮箱注册")
    @PostMapping("/signInByEmail")
    public Result<WxUserLoginVO> signInByEmail(
            @Parameter(name = "userSignInByEmailDTO", description = "移动端用户邮箱注册参数")
            @RequestBody UserSignInByEmailDTO userSignInByEmailDTO) {
        log.info("邮箱注册:{}", userSignInByEmailDTO);
        User user = userDomainService.signInByEmail(userSignInByEmailDTO);
        
        // 生成jwt令牌
        WxUserLoginVO wxUserLoginVO = createWxUserLoginVO(user);
        log.info("邮箱注册成功返回:{}", wxUserLoginVO);
        
        return Result.success(wxUserLoginVO);
    }




    private WxUserLoginVO createWxUserLoginVO(User user) {
        HashMap<String, Object> claims = new HashMap<>();
        claims.put(JwtClaimsConstant.USER_ID, user.getId());
        String jwt = JwtUtil.createJWT(jwtProperties.getWxSecretKey(), jwtProperties.getWxTtl(), claims);

        // 封装VO
        return WxUserLoginVO.builder()
                .id(user.getId())
                .openid(user.getOpenid())
                .token(jwt)
                .build();
    }
}

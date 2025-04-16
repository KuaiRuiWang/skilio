package com.winter.common.controller;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.winter.common.pojo.*;
import com.winter.infra.basic.entity.User;
import com.winter.infra.basic.service.IUserService;
import com.winter.utils.AesEncryptUtil;
import com.wf.captcha.ArithmeticCaptcha;
import com.winter.utils.JWTUtil;
import com.winter.utils.PasswordEncryption;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import javax.servlet.http.HttpServletRequest;

@RestController
@Slf4j
public class CommonController {

    @GetMapping("/401")
    public Response notAuth() {
        return Response.failed(ResponseType.UNAUTHORIZED);
    }

    @GetMapping("/404")
    public Response notFound() {
        return Response.failed(ResponseType.NOT_FOUND);
    }

    @GetMapping("/notlogin")
    public Response notlogin() {
        return Response.failed(ResponseType.NOT_LOGIN);
    }

    @GetMapping("/code")
    public Response getCode() throws Exception {
        ArithmeticCaptcha captcha = new ArithmeticCaptcha(120, 40);
        captcha.getArithmeticString();
        // 获取运算的结果
        String result = captcha.text();
        String content = result + "_" + System.currentTimeMillis();
        String key = AesEncryptUtil.encrypt(content);
        CodeVO codeVO = new CodeVO(captcha.toBase64(), key);
        return Response.success(codeVO);
    }
    @Resource
    private IUserService userService;

    @Value("${skilio.password-key}")
    private String passwordKey;

    @PostMapping("/login")
    public Response Login(@Validated @RequestBody LoginForm loginForm) throws Exception {
        String userName = loginForm.getUserName();
        String password = loginForm.getPassword();
        String key = loginForm.getKey();
        String code = loginForm.getCode();
        String result = AesEncryptUtil.decrypt(key);
        String[] list = result.split("_");
        String realCode = list[0];
        long time = Long.parseLong(list[1]);
        long now = System.currentTimeMillis();
        if (!"000000".equals(code)) {
            // 万能验证码直接跳过
            if (now - time > 60 * 1000) {
                // 验证码一分钟过期
                return Response.failed("验证码已过期");
            }
            if (!code.equals(realCode)) {
                return Response.failed("验证码错误");
            }
        }
        User user = userService.getOne(new QueryWrapper<User>().eq("username", userName));
        if(user == null){
            return Response.failed("账号不存在");
        }
        UserToken userToken = new UserToken();
        String decrypt = PasswordEncryption.decrypt(user.getPassword(), passwordKey);
        if (decrypt.equals(password)) {
            userToken.setId(user.getId());
            userToken.setUserName(user.getUsername());
            userToken.setName(user.getName());
            userToken.setPort(PortType.WEB);
            String token = JWTUtil.sign(userToken);
            return Response.success(token);
        }
        return Response.failed("账号或密码有误");
    }

    @GetMapping("/user/info")
    public Response getUserInfo(HttpServletRequest request){
        UserToken userToken = (UserToken) request.getAttribute("user");
        return Response.success(userToken);
    }

    @GetMapping("/user/detailedInfo")
    public Response getUserDetailedInfo(HttpServletRequest request){
        UserToken userToken = (UserToken) request.getAttribute("user");
        User user = userService.getById(userToken.getId());
        return Response.success(user);
    }

}

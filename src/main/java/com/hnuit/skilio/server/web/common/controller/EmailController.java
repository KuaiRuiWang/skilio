package com.hnuit.skilio.server.web.common.controller;

import com.hnuit.skilio.common.exception.base.BaseException;
import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.common.service.EmailService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import java.util.HashMap;
import java.util.Map;

@Slf4j
@Tag(name = "邮件服务", description = "邮件服务相关接口")
@RestController("emailController")
@RequestMapping("/email")
public class EmailController {

    @Resource
    private EmailService emailService;

    @Operation(summary = "发送邮件验证码", description = "发送邮件验证码")
    @PutMapping("/send")
    public Result<Long> send(@RequestBody String email) {
        try {
            // 去除可能的引号和空白字符
            email = email.trim();
            if (email.startsWith("\"") && email.endsWith("\"")) {
                email = email.substring(1, email.length() - 1);
            }
            
            log.info("发送邮箱验证码，邮箱: {}", email);
            Long verificationId = emailService.sendVerificationCode(email);
            return Result.success(verificationId);
        } catch (IllegalArgumentException e) {
            log.error("邮箱格式错误: {}", email);
            return Result.error("邮箱格式不正确");
        } catch (Exception e) {
            log.error("发送验证码失败，邮箱: {}, 错误: {}", email, e.getMessage());
            return Result.error("验证码发送失败，请稍后再试");
        }
    }

    @Operation(summary = "测试异常通知", description = "测试异常通知")
    @GetMapping("/testException")
    public void testException(){
        throw new RuntimeException("测试异常通知");
    }


//    @ExceptionHandler(Exception.class)
//    public Result<String> handleException(Exception e) {
//        log.error("邮件服务异常: {}", e.getMessage());
//        return Result.error("服务异常，请稍后再试");
//    }


}

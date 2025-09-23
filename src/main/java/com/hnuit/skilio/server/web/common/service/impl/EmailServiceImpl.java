package com.hnuit.skilio.server.web.common.service.impl;

import com.hnuit.skilio.common.utils.EmailUtil;
import com.hnuit.skilio.pojo.dto.EmailDTO;
import com.hnuit.skilio.server.infra.basic.entity.VerificationCodes;
import com.hnuit.skilio.server.infra.basic.mapper.VerificationCodesMapper;
import com.hnuit.skilio.server.web.common.service.EmailService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import com.hnuit.skilio.common.constant.MessageConstant;
import com.hnuit.skilio.common.exception.EmailException;

import javax.annotation.Resource;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.Random;
import java.util.regex.Pattern;

@Slf4j
@Service
public class EmailServiceImpl implements EmailService {

    @Resource
    private EmailUtil emailUtil;
    
    @Resource
    private VerificationCodesMapper verificationCodesMapper;
    
    /**
     * 验证码有效时间（分钟）
     */
    private static final int VERIFICATION_CODE_EXPIRE_MINUTES = 1;
    
    /**
     * 邮箱格式正则表达式
     */
    private static final Pattern EMAIL_PATTERN = Pattern.compile("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$");
    
    @Override
    public Long sendVerificationCode(String email) {
        // 验证邮箱格式
        if (!isValidEmail(email)) {
            log.error("邮箱格式不正确: {}", email);
            throw new IllegalArgumentException("邮箱格式不正确");
        }
        
        // 生成6位数字验证码
        String code = generateSixDigitCode();
        
        // 保存验证码到数据库并获取ID
        Long verificationId = saveVerificationCode(email, code);
        
        // 发送邮件
        sendVerificationEmail(email, code);
        
        return verificationId;
    }

    @Override
    public boolean sendExceptionEmail(String email, String message) {
        if (email != null && !email.trim().isEmpty()) {
            // 设置邮件内容
            Map<String, Object> contentMap = new HashMap<>();
            contentMap.put("message", message != null ? message : "未知异常");
            contentMap.put("timestamp", LocalDateTime.now().toString().replace("T", " "));
            
            // 构建邮件DTO
            EmailDTO emailDTO = EmailDTO.builder()
                    .template("exception.html")
                    .email(email)
                    .subject("Skilio - 异常报告")
                    .commentMap(contentMap)
                    .build();

            // 发送邮件
            try {
                emailUtil.sendHtmlMail(emailDTO);
                log.info("异常报告邮件发送成功，邮箱: {}, 异常信息: {}", email, message);
                return true;
            } catch (Exception e) {
                log.error("异常报告邮件发送失败，邮箱: {}, 错误: {}", email, e.getMessage());
                return false;
            }
        }
        return false;
    }

    /**
     * 验证邮箱格式是否正确
     */
    private boolean isValidEmail(String email) {
        if (email == null || email.trim().isEmpty()) {
            return false;
        }
        return EMAIL_PATTERN.matcher(email).matches();
    }
    
    /**
     * 生成6位随机数字验证码
     */
    private String generateSixDigitCode() {
        Random random = new Random();
        int code = 100000 + random.nextInt(900000); // 生成100000-999999之间的随机数
        return String.valueOf(code);
    }
    
    /**
     * 保存验证码到数据库
     * @return 验证码记录ID
     */
    private Long saveVerificationCode(String email, String code) {
        // 创建验证码实体
        VerificationCodes verificationCode = new VerificationCodes();
        verificationCode.setEmail(email);
        verificationCode.setVerificationCode(code);
        verificationCode.setCreateTime(LocalDateTime.now());
        verificationCode.setExpiresTime(LocalDateTime.now().plusMinutes(VERIFICATION_CODE_EXPIRE_MINUTES));
        
        // 保存到数据库
        verificationCodesMapper.insert(verificationCode);
        
        // 返回生成的ID
        return verificationCode.getId();
    }
    
    /**
     * 发送验证码邮件
     */
    private void sendVerificationEmail(String email, String code) {
        try {
            // 设置邮件内容
            Map<String, Object> contentMap = new HashMap<>();
            contentMap.put("content", code);
            
            // 构建邮件DTO
            EmailDTO emailDTO = EmailDTO.builder()
                    .template("common.html")
                    .email(email)
                    .subject("Skilio - 验证码")
                    .commentMap(contentMap)
                    .build();
            
            // 发送邮件
            emailUtil.sendHtmlMail(emailDTO);
            log.info("验证码邮件发送成功，邮箱: {}", email);
        } catch (Exception e) {
            log.error("验证码邮件发送失败，邮箱: {}, 错误: {}", email, e.getMessage());
            throw new EmailException(MessageConstant.EMAIL_SEND_FAILED + ": " + e.getMessage());
        }
    }



}

package com.hnuit.YOUR_JWT_SECRETaiagent.controller;

import com.hnuit.YOUR_JWT_SECRETaiagent.constant.JwtClaimsConstant;
import com.hnuit.YOUR_JWT_SECRETaiagent.properties.JwtProperties;
import com.hnuit.YOUR_JWT_SECRETaiagent.util.JwtUtil;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/jwt")
@Slf4j
public class JwtTestController {

    @Autowired
    private JwtProperties jwtProperties;

    @GetMapping("/generate")
    public Map<String, Object> generateToken(@RequestParam(defaultValue = "123") Long userId) {
        Map<String, Object> claims = new HashMap<>();
        claims.put(JwtClaimsConstant.USER_ID, userId);
        
        String token = JwtUtil.createJWT(
            jwtProperties.getUserSecretKey(),
            jwtProperties.getUserTtl(),
            claims
        );
        
        Map<String, Object> result = new HashMap<>();
        result.put("token", token);
        result.put("userId", userId);
        result.put("tokenName", jwtProperties.getUserTokenName());
        result.put("message", "JWT token生成成功");
        
        log.info("生成JWT token: {}, 用户ID: {}", token, userId);
        return result;
    }
}
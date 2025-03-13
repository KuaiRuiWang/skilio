package com.hnuit.skilio;

import com.hnuit.skilio.common.constant.JwtClaimsConstant;
import com.hnuit.skilio.common.properties.JwtProperties;
import com.hnuit.skilio.common.utils.JwtUtil;
import io.jsonwebtoken.Claims;
import lombok.extern.slf4j.Slf4j;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

import javax.annotation.Resource;

@SpringBootTest
@Slf4j
public class testJwt {
    @Resource
    private JwtProperties jwtProperties;
    @Test
    public void testJwt(){
        String secretKey=jwtProperties.getUserSecretKey();
        log.info("secretKey:{}",secretKey);
        String token="eyJhbGciOiJIUzI1NiJ9.eyJleHAiOjE3NDkwNDg4MTcsInVzZXJJZCI6MTkwMDA0ODIzNDk1NjU4NzAxMH0.4pGUFCIWkcL7t9JXgI7Ls1-XrcbSzr8PxnAsZFUgd_Q";
        Claims claims = JwtUtil.parseJWT(secretKey, token);
        Long userId = Long.valueOf(claims.get(JwtClaimsConstant.USER_ID).toString());
        log.info("当前用户id：{}", userId);
    }
}

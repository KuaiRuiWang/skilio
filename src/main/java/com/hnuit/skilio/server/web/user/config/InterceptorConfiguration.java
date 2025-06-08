package com.hnuit.skilio.server.web.user.config;

import com.hnuit.skilio.server.web.admin.interceptor.JwtTokenAdminInterceptor;
import com.hnuit.skilio.server.web.user.interceptor.JwtTokenUseInterceptor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurationSupport;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import javax.annotation.Resource;

@Slf4j
@Configuration("useInterceptorConfiguration")
public class InterceptorConfiguration implements WebMvcConfigurer {
    @Resource
    private JwtTokenUseInterceptor jwtTokenUseInterceptor;

    public void addInterceptors(InterceptorRegistry registry) {
        log.info("开始注册用户端拦截器......");
        // 网页端拦截器
        registry.addInterceptor(jwtTokenUseInterceptor)
                .addPathPatterns("/user/**", "/course/course/**", "/api/v1/**","/skillcoin/skillcoin/**")
                .excludePathPatterns(
                        "/user/user/login",
                        "/user/user/signUp",
                        "/api/v1/users/login",
                        "/api/v1/users/signUpByEmail",
                        "/course/course/recommended",
                        "/course/course/details/**",
                        "/course/course/related",
                        "/course/course/categories",
                        "/v3/api-docs/**",
                        "/doc.html",
                        "/webjars/**");
    }
}

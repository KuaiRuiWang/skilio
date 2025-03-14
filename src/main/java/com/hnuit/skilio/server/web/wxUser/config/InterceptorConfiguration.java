package com.hnuit.skilio.server.web.wxUser.config;

import com.hnuit.skilio.server.web.admin.interceptor.JwtTokenAdminInterceptor;
import com.hnuit.skilio.server.web.wxUser.interceptor.JwtTokenWxUseInterceptor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurationSupport;

import javax.annotation.Resource;

@Slf4j
@Configuration("wxInterceptorConfiguration")
public class InterceptorConfiguration extends WebMvcConfigurationSupport {
    @Resource
    private JwtTokenWxUseInterceptor jwtTokenWxUseInterceptor;

    protected void addInterceptors(InterceptorRegistry registry) {
        log.info("开始注册微信端拦截器......");
        //微信端拦截器
        registry.addInterceptor(jwtTokenWxUseInterceptor)
                .addPathPatterns("/wxUser/**")
                .excludePathPatterns("/wxUser/user/login",
                        "/v3/api-docs/**",
                        "/doc.html",
                        "/webjars/**"
                );
    }
}

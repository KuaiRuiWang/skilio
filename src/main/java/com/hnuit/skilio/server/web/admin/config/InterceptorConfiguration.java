package com.hnuit.skilio.server.web.admin.config;

import com.hnuit.skilio.server.web.admin.interceptor.JwtTokenAdminInterceptor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurationSupport;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import javax.annotation.Resource;

@Slf4j
@Configuration("adminInterceptorConfiguration")
public class InterceptorConfiguration implements WebMvcConfigurer {
    @Resource
    private JwtTokenAdminInterceptor jwtTokenAdminInterceptor;

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        log.info("开始注册管理员端拦截器......");
        //管理员端拦截器
        registry.addInterceptor(jwtTokenAdminInterceptor)
                .addPathPatterns("/admin/**")
                .excludePathPatterns("/admin/employee/signUp", //员工注册
                        "/admin/employee/signIn", //员工登录
                        "/admin/logs/**", // 排除日志相关接口
                        "/v3/api-docs/**",      // 排除SpringDoc接口文档JSON
                        "/doc.html",            // 排除Knife4j UI
                        "/webjars/**"           // 排除静态资源
                );
    }
}

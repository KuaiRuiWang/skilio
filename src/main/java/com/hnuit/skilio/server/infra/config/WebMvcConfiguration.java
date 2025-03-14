package com.hnuit.skilio.server.infra.config;

import com.hnuit.skilio.server.interceptor.JwtTokenAdminInterceptor;
import com.hnuit.skilio.server.interceptor.JwtTokenUseInterceptor;
import com.hnuit.skilio.server.interceptor.JwtTokenWxUseInterceptor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurationSupport;

import javax.annotation.Resource;

@Slf4j
@Configuration
public class WebMvcConfiguration extends WebMvcConfigurationSupport {

    @Resource
    private JwtTokenAdminInterceptor jwtTokenAdminInterceptor;
    @Resource
    private JwtTokenWxUseInterceptor jwtTokenWxUseInterceptor;

    @Resource
    private JwtTokenUseInterceptor jwtTokenUseInterceptor;

    /**
     * 注册自定义拦截器
     *
     * @param registry
     */
    protected void addInterceptors(InterceptorRegistry registry) {
        log.info("开始注册自定义拦截器...");
        //管理员端拦截器
        registry.addInterceptor(jwtTokenAdminInterceptor)
                .addPathPatterns("/admin/**")
                .excludePathPatterns("/admin/employee/signUp", //员工注册
                        "/admin/employee/signIn", //员工登录
                        "/v3/api-docs/**",      // 排除SpringDoc接口文档JSON
                        "/doc.html",            // 排除Knife4j UI
                        "/webjars/**"           // 排除静态资源

                );

        //微信端拦截器
        registry.addInterceptor(jwtTokenWxUseInterceptor)
                .addPathPatterns("/wxUser/**")
                .excludePathPatterns("/wxUser/user/login",
                        "/v3/api-docs/**",
                        "/doc.html",
                        "/webjars/**"
                );

        // 网页端拦截器
        registry.addInterceptor(jwtTokenWxUseInterceptor)
                .addPathPatterns("/user/**")
                .excludePathPatterns("/user/user/login",
                        "/user/user/signUp",
                        "/v3/api-docs/**",
                        "/doc.html",
                        "/webjars/**"
                );

    }

    /**
     * 设置静态资源映射
     * @param registry
     */
    protected void addResourceHandlers(ResourceHandlerRegistry registry) {
        log.info("设置SpringDoc静态资源映射");

        // Knife4j的增强UI资源
        registry.addResourceHandler("doc.html")
                .addResourceLocations("classpath:/META-INF/resources/");
        registry.addResourceHandler("/webjars/**")
                .addResourceLocations("classpath:/META-INF/resources/webjars/");

        // SpringDoc默认资源（可选）
        registry.addResourceHandler("/swagger-ui/**")
                .addResourceLocations("classpath:/META-INF/resources/webjars/springdoc-openapi-ui/");
    }

}

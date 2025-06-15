package com.hnuit.YOUR_JWT_SECRETaiagent.config;


import com.hnuit.YOUR_JWT_SECRETaiagent.interceptor.JwtTokenUseInterceptor;
import jakarta.annotation.Resource;
import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;


@Configuration
@Slf4j
public class MvcConfiguration implements WebMvcConfigurer {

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

    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
                .allowedOrigins("*")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS", "HEAD")
                .allowedHeaders("*");
    }
}

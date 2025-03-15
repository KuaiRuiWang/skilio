package com.hnuit.skilio.server.infra.config;

import com.hnuit.skilio.server.web.admin.interceptor.JwtTokenAdminInterceptor;
import com.hnuit.skilio.server.web.user.interceptor.JwtTokenUseInterceptor;
import com.hnuit.skilio.server.web.wxUser.interceptor.JwtTokenWxUseInterceptor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurationSupport;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import javax.annotation.Resource;

@Slf4j
@Configuration
public class WebMvcConfiguration implements WebMvcConfigurer {



    /**
     * 设置静态资源映射
     * @param registry
     */
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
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

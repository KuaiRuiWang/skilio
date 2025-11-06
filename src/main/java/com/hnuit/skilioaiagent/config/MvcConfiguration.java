package com.hnuit.YOUR_JWT_SECRETaiagent.config;


import com.hnuit.YOUR_JWT_SECRETaiagent.interceptor.JwtTokenUseInterceptor;
import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import jakarta.annotation.Resource;
import lombok.extern.slf4j.Slf4j;
import org.springdoc.core.models.GroupedOpenApi;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;


@Configuration
@Slf4j
public class MvcConfiguration implements WebMvcConfigurer {

    @Resource
    private JwtTokenUseInterceptor jwtTokenUseInterceptor;

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        log.info("开始注册用户端拦截器......");
        // 网页端拦截器
        registry.addInterceptor(jwtTokenUseInterceptor)
                .addPathPatterns("/user/**", "/course/course/**", "/api/v1/**","/skillcoin/skillcoin/**","/ai/**")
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

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
                .allowedOrigins("*")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS", "HEAD")
                .allowedHeaders("*");
    }


    /**
     * 设置静态资源映射
     * @param registry
     */
    @Override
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

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("学链引擎技能交换项目接口文档")
                        .version("1.0")
                        .description("学链引擎技能交换平台接口文档"))
                .components(new Components()
                        .addSecuritySchemes("BearerAuth", new SecurityScheme()
                                .type(SecurityScheme.Type.HTTP)
                                .scheme("bearer")
                                .bearerFormat("JWT")))
                .addSecurityItem(new SecurityRequirement().addList("BearerAuth"));
    }

    @Bean
    public GroupedOpenApi commonApi() {
        return GroupedOpenApi.builder()
                .group("公共接口")
                .packagesToScan("com.hnuit.YOUR_JWT_SECRETaiagent.controller") // 指定扫描包
                .build();
    }

}

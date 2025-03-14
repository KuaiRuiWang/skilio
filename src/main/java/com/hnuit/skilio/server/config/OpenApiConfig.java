package com.hnuit.skilio.server.config;

import com.hnuit.skilio.common.constant.ControllerPackageNameConstant;
import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springdoc.core.GroupedOpenApi;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    // 管理端接口分组
    @Bean
    public GroupedOpenApi adminApi() {
        return GroupedOpenApi.builder()
                .group("管理端接口")
                .packagesToScan(ControllerPackageNameConstant.ADMIN_CONTROLLER_MAPPER_PACKAGE_NAME) // 指定扫描包
                .build();
    }

    // 用户端接口分组
    @Bean
    public GroupedOpenApi userApi() {
        return GroupedOpenApi.builder()
                .group("用户端接口")
                .packagesToScan(ControllerPackageNameConstant.USER_CONTROLLER_MAPPER_PACKAGE_NAME) // 指定扫描包
                .build();
    }

    // 微信端接口分组
    @Bean
    public GroupedOpenApi wxUserApi() {
        return GroupedOpenApi.builder()
                .group("微信端接口")
                .packagesToScan(ControllerPackageNameConstant.WX_USER_CONTROLLER_MAPPER_PACKAGE_NAME) // 指定扫描包
                .build();
    }

    @Bean
    public GroupedOpenApi commomApi() {
        return GroupedOpenApi.builder()
                .group("公共接口")
                .packagesToScan(ControllerPackageNameConstant.COMMON_CONTROLLER_MAPPER_PACKAGE_NAME) // 指定扫描包
                .build();
    }



    // 全局OpenAPI配置（标题、版本等）
    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("兴趣技能交换平台(简称:Skilio)项目接口文档")
                        .version("1.0")
                        .description("兴趣技能交换平台接口文档"))
                .components(new Components()
                        .addSecuritySchemes("BearerAuth", new SecurityScheme()
                                .type(SecurityScheme.Type.HTTP)
                                .scheme("bearer")
                                .bearerFormat("JWT")))
                .addSecurityItem(new SecurityRequirement().addList("BearerAuth"));
    }
}
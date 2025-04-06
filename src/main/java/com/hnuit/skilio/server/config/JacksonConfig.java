package com.hnuit.skilio.server.config;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.module.SimpleModule;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.converter.json.Jackson2ObjectMapperBuilder;

/**
 * Jackson全局配置
 * 主要解决Long类型精度丢失问题
 */
@Configuration
public class JacksonConfig {

    /**
     * 配置ObjectMapper
     * 将Long类型序列化为字符串，避免前端JavaScript处理Long值时精度丢失
     * JavaScript的Number类型最大安全整数为2^53-1，超过这个值会丢失精度
     * Java的Long类型范围为-2^63到2^63-1，远大于JavaScript的安全整数范围
     *
     * @return 配置好的ObjectMapper实例
     */
    @Bean
    public ObjectMapper jacksonObjectMapper(Jackson2ObjectMapperBuilder builder) {
        ObjectMapper objectMapper = builder.createXmlMapper(false).build();
        
        // 创建自定义序列化配置模块
        SimpleModule simpleModule = new SimpleModule();
        
        // 配置Long和long类型序列化为字符串
        simpleModule.addSerializer(Long.class, ToStringSerializer.instance);
        simpleModule.addSerializer(Long.TYPE, ToStringSerializer.instance);
        
        // 注册模块到ObjectMapper
        objectMapper.registerModule(simpleModule);
        
        return objectMapper;
    }
} 
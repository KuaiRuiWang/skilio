package com.hnuit.skilio.server.config;

import com.hnuit.skilio.common.utils.StringEmptyAsNullUtil;
import org.springframework.core.MethodParameter;
import org.springframework.http.HttpInputMessage;
import org.springframework.http.converter.HttpMessageConverter;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.servlet.mvc.method.annotation.RequestBodyAdvice;

import java.io.IOException;
import java.lang.reflect.Type;

/**
 * 全局请求处理器
 * 将请求中的空字符串自动转换为null值
 */
@ControllerAdvice
public class EmptyStringToNullRequestAdvice implements RequestBodyAdvice {

    @Override
    public boolean supports(MethodParameter methodParameter, Type targetType, Class<? extends HttpMessageConverter<?>> converterType) {
        return true; // 支持所有请求
    }

    @Override
    public HttpInputMessage beforeBodyRead(HttpInputMessage inputMessage, MethodParameter parameter, Type targetType, 
                                          Class<? extends HttpMessageConverter<?>> converterType) throws IOException {
        return inputMessage; // 在读取前不做处理
    }

    @Override
    public Object afterBodyRead(Object body, HttpInputMessage inputMessage, MethodParameter parameter, 
                               Type targetType, Class<? extends HttpMessageConverter<?>> converterType) {
        // 在请求体读取后，将所有空字符串转换为null
        StringEmptyAsNullUtil.convertEmptyStringsToNull(body);
        return body;
    }

    @Override
    public Object handleEmptyBody(Object body, HttpInputMessage inputMessage, MethodParameter parameter, 
                                 Type targetType, Class<? extends HttpMessageConverter<?>> converterType) {
        return body; // 处理空请求体的情况
    }
} 
package com.hnuit.skilio.server.web.admin.annotation;

import java.lang.annotation.*;

/**
 * 操作日志注解
 */
@Target({ElementType.METHOD})
@Retention(RetentionPolicy.RUNTIME)
@Documented
public @interface OperationLog {
    
    /**
     * 操作内容
     */
    String value() default "";
    
    /**
     * 操作类型
     */
    String operationType() default "";
    
    /**
     * 操作模块
     */
    String operationModule() default "";
} 
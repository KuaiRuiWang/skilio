package com.hnuit.skilio.common.exception;

import com.hnuit.skilio.common.exception.base.BaseException;

/**
 * 业务异常
 */
public class BusinessException extends BaseException {
    private static final long serialVersionUID = 1L;

    // 错误码常量
    public static final String ERROR_BUSINESS = "business.error";
    public static final String ERROR_PARAM_EMPTY = "business.param.empty";
    public static final String ERROR_DATA_NOT_FOUND = "business.data.not.found";
    public static final String ERROR_UNAUTHORIZED = "business.unauthorized";
    public static final String ERROR_OPERATION_FAILED = "business.operation.failed";

    /**
     * 默认构造函数，使用默认错误码
     */
    public BusinessException() {
        super("business", ERROR_BUSINESS, null, null);
    }

    /**
     * 使用自定义消息构造
     * 
     * @param message 自定义错误消息
     */
    public BusinessException(String message) {
        super("business", ERROR_BUSINESS, null, message);
    }

    /**
     * 使用指定错误码和消息构造
     * 
     * @param code 错误码
     * @param message 错误消息
     */
    public BusinessException(String code, String message) {
        super("business", code, null, message);
    }

    /**
     * 使用指定错误码、参数和消息构造
     * 
     * @param code 错误码
     * @param args 错误码对应的参数
     * @param message 错误消息
     */
    public BusinessException(String code, Object[] args, String message) {
        super("business", code, args, message);
    }
} 
package com.hnuit.skilio.common.exception;

import com.hnuit.skilio.common.exception.base.BaseException;

/**
 * 密码错误异常
 */
public class PasswordIncorrectException extends BaseException {
    private static final long serialVersionUID = 1L;

    public PasswordIncorrectException() {
        super("user", "password.incorrect", null, null);
    }
    
    public PasswordIncorrectException(String message) {
        super("user", "password.incorrect", null, message);
    }
} 
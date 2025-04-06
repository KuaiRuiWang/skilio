package com.hnuit.skilio.common.exception;

import com.hnuit.skilio.common.exception.base.BaseException;

/**
 * 用户不存在异常
 */
public class UserNotFoundException extends BaseException {
    private static final long serialVersionUID = 1L;

    public UserNotFoundException() {
        super("user", "user.not.found", null, null);
    }
    
    public UserNotFoundException(String message) {
        super("user", "user.not.found", null, message);
    }
} 
package com.hnuit.skilio.common.exception;

import com.hnuit.skilio.common.exception.base.BaseException;

/**
 * Token无效或过期异常
 */
public class TokenInvalidException extends BaseException {
    private static final long serialVersionUID = 1L;

    public TokenInvalidException() {
        super("auth", "token.invalid", null, null);
    }
    
    public TokenInvalidException(String message) {
        super("auth", "token.invalid", null, message);
    }
} 
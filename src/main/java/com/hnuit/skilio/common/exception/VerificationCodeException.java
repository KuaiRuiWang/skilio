package com.hnuit.skilio.common.exception;

import com.hnuit.skilio.common.exception.base.BaseException;

/**
 * 验证码相关异常
 */
public class VerificationCodeException extends BaseException {
    private static final long serialVersionUID = 1L;

    public VerificationCodeException() {
        super("verification", "verification.code.error", null, null);
    }
    
    public VerificationCodeException(String message) {
        super("verification", "verification.code.error", null, message);
    }
} 
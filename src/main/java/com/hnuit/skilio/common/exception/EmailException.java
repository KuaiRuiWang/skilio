package com.hnuit.skilio.common.exception;

import com.hnuit.skilio.common.exception.base.BaseException;

/**
 * 邮件发送相关异常
 */
public class EmailException extends BaseException {
    private static final long serialVersionUID = 1L;

    public EmailException() {
        super("email", "email.send.error", null, null);
    }
    
    public EmailException(String message) {
        super("email", "email.send.error", null, message);
    }
} 
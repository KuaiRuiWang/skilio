package com.hnuit.skilio.common.exception;

import com.hnuit.skilio.common.exception.base.BaseException;

/**
 * 更新操作失败异常
 */
public class UpdateFailedException extends BaseException {
    private static final long serialVersionUID = 1L;

    public UpdateFailedException() {
        super("common", "update.failed", null, null);
    }
    
    public UpdateFailedException(String message) {
        super("common", "update.failed", null, message);
    }
} 
package com.hnuit.skilio.common.exception;

import com.hnuit.skilio.common.exception.base.BaseException;

/**
 * 文件操作相关异常
 */
public class FileException extends BaseException {
    private static final long serialVersionUID = 1L;

    public FileException() {
        super("file", "file.operation.error", null, null);
    }
    
    public FileException(String message) {
        super("file", "file.operation.error", null, message);
    }
} 
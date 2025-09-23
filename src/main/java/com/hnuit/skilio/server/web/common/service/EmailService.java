package com.hnuit.skilio.server.web.common.service;

public interface EmailService {
    /**
     * 发送邮箱验证码
     * @param email 收件人邮箱
     * @return 验证码记录ID
     */
    Long sendVerificationCode(String email);

    /**
     * 系统异常推送邮箱
     * @param email 收件人邮箱
     * @param message 异常信息
     * @return
     */
    boolean sendExceptionEmail(String email, String message);
}

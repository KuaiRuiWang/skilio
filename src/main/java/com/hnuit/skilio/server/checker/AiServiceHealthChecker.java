package com.hnuit.skilio.server.checker;
import org.springframework.stereotype.Service;

@Service
public class AiServiceHealthChecker {

    // ✅ 默认 AI 服务是可用的
    private volatile boolean isAiServiceAvailable = true;


    public boolean isAiServiceAvailable() {
        return isAiServiceAvailable;
    }

    public void setAiServiceAvailable(boolean available) {
        this.isAiServiceAvailable = available;
    }
}
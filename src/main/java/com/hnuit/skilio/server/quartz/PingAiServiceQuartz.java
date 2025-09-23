package com.hnuit.skilio.server.quartz;

import com.hnuit.skilio.common.utils.HttpClientUtil;
import com.hnuit.skilio.server.checker.AiServiceHealthChecker;
import com.hnuit.skilio.server.web.common.service.EmailService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import javax.annotation.Resource;

@Component
@ConditionalOnProperty(
        prefix = "skilio.scheduled",
        name = "enable-ai-health-check",
        havingValue = "true",          // 当配置为 true 时才加载该 Bean
        matchIfMissing = true          // 如果配置项不存在，默认认为是 true（可选）
)
public class PingAiServiceQuartz {

    @Resource
    private EmailService emailService;

    @Value("${skilio.exceptionEmail}")
    private String exceptionEmail;

    @Value("${skilio.service.ai.url}")
    private String aiServiceUrl;

    @Resource
    private AiServiceHealthChecker aiServiceHealthChecker; // ✅ 注入健康检查器

    // 每 2 分钟执行一次，方法必须是 public
    @Scheduled(cron = "0 0/2 * * * ?")
    public void pingAiService() {
        try {
            String pingAiServiceUrl="http://"+aiServiceUrl+"/health/check";
            String body = HttpClientUtil.doGet(pingAiServiceUrl, null);
            if(!body.equals("ok")){
                emailService.sendExceptionEmail(exceptionEmail,
                        "AI服务"+aiServiceUrl+"异常，请检查：" + body);
                aiServiceHealthChecker.setAiServiceAvailable(false);
            }
        }
        catch (Exception e) {
            // 可以选择发送告警、记录状态等，但不阻断程序
            aiServiceHealthChecker.setAiServiceAvailable(false);
            emailService.sendExceptionEmail(exceptionEmail,
                    "无法连接到 AI 服务:"+aiServiceUrl+"\t服务可能未启动：" + e.getMessage());
        }
    }
}

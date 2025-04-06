package com.hnuit.skilio;

import com.hnuit.skilio.common.utils.EmailUtil;
import com.hnuit.skilio.pojo.dto.EmailDTO;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.TimeoutException;

@SpringBootTest
public class TestEmail {

    @Autowired
    private EmailUtil emailUtil;

    private String email="2513294668@qq.com";

    @Test
    public void sendMessage() throws InterruptedException, ExecutionException, TimeoutException {
        Map<String, Object> map = new HashMap<>();
        map.put("content", "SB");
        EmailDTO emailDTO = EmailDTO.builder()
                .template("common.html")
                .email(email)
                .subject("主题")
                .commentMap(map).build();
                
        // Send email and wait for completion to ensure it's sent before test ends
        CompletableFuture<Void> future = CompletableFuture.runAsync(() -> emailUtil.sendHtmlMail(emailDTO));
        
        // Wait for the email to be sent (with timeout to avoid infinite waiting)
        future.get(30, TimeUnit.SECONDS);
    }

    @Test
    public void sendPeriodicEmails() throws InterruptedException, ExecutionException, TimeoutException {
        // Set the number of emails to send
        int emailCount = 20; // Will send 5 emails, one per minute
        
        for (int i = 0; i < emailCount; i++) {
            Map<String, Object> map = new HashMap<>();
            map.put("content", "SB" + (i + 1));
            EmailDTO emailDTO = EmailDTO.builder()
                    .template("common.html")
                    .email(email)
                    .subject("你的验证码 #" + (i + 1))
                    .commentMap(map).build();
                    
            // Send email
            CompletableFuture<Void> future = CompletableFuture.runAsync(() -> emailUtil.sendHtmlMail(emailDTO));
            
            // Wait for the email to be sent
            future.get(30, TimeUnit.SECONDS);
            
            System.out.println("邮件 #" + (i + 1) + " 已发送，时间: " + java.time.LocalDateTime.now());
            
            // Skip waiting after the last email
            if (i < emailCount - 1) {
                // Wait for 1 minute before sending the next email
                Thread.sleep(6000);
            }
        }
    }

}

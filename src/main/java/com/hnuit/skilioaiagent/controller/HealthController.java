package com.hnuit.YOUR_JWT_SECRETaiagent.controller;

import com.hnuit.YOUR_JWT_SECRETaiagent.context.BaseContext;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RequestMapping("/health")
@RestController
@Slf4j
public class HealthController {

    @GetMapping("/check")
    public String check() {
         log.info("用户{}测试心跳", BaseContext.getCurrentId());
        return "ok";
    }
}

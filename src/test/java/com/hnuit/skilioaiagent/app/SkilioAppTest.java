package com.hnuit.YOUR_JWT_SECRETaiagent.app;

import cn.hutool.core.lang.UUID;
import jakarta.annotation.Resource;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.*;
@SpringBootTest
class SkilioAppTest {

    @Resource
    private SkilioApp YOUR_JWT_SECRETApp;


    @Test
    void doChatWithTools() {
        String uuid= UUID.randomUUID().toString();
        String content = YOUR_JWT_SECRETApp.doChatWithTools("编程课程有些什么", uuid);
        System.out.println(content);
    }
}
package com.hnuit.YOUR_JWT_SECRETaiagent.app;

import cn.hutool.core.lang.UUID;
import jakarta.annotation.Resource;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import reactor.core.publisher.Flux;

import static org.junit.jupiter.api.Assertions.*;
@SpringBootTest
class SkilioAppTest {

    @Resource
    private SkilioApp YOUR_JWT_SECRETApp;


    @Test
    void doChatWithTools() {
        String chat = YOUR_JWT_SECRETApp.doChatWithTools("我想学习编程 ", UUID.randomUUID().toString());

        System.out.println(chat);

    }
}
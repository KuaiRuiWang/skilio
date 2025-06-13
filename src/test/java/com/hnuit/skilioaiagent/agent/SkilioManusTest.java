package com.hnuit.YOUR_JWT_SECRETaiagent.agent;

import jakarta.annotation.Resource;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.*;
@SpringBootTest
class SkilioManusTest {
    
    @Resource
    private SkilioManus YOUR_JWT_SECRETManus;
    
    @Test
    void step() {
        String answer = YOUR_JWT_SECRETManus.run("我想学习编程，有什么编程类的课程");
        System.out.println(answer);
    }

}
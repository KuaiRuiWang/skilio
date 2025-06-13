package com.hnuit.YOUR_JWT_SECRETaiagent;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@MapperScan("com.hnuit.YOUR_JWT_SECRETaiagent.mapper")
public class SkilioAiAgentApplication {

    public static void main(String[] args) {
        SpringApplication.run(SkilioAiAgentApplication.class, args);
    }

}

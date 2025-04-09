package com.hnuit.skilio;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.transaction.annotation.EnableTransactionManagement;

@SpringBootApplication
@EnableTransactionManagement //开启注解方式的事务管理
@EnableCaching//开启缓存
@MapperScan({
        "com.hnuit.skilio.server.infra.basic.mapper",
        "com.hnuit.skilio.server.web.admin.mapper"
})
public class SkilioApplication {
    public static void main(String[] args) {
        SpringApplication.run(SkilioApplication.class, args);

    }

}

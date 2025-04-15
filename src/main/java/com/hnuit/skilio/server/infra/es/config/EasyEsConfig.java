package com.hnuit.skilio.server.infra.es.config;

import lombok.extern.slf4j.Slf4j;
import org.dromara.easyes.starter.config.EasyEsConfigProperties;
import org.dromara.easyes.starter.register.EsMapperScan;
import org.springframework.context.annotation.Configuration;

/**
 * Easy-ES配置类
 */
@Slf4j
@Configuration
@EsMapperScan("com.hnuit.skilio.server.infra.es.mapper")
public class EasyEsConfig {

    public EasyEsConfig(EasyEsConfigProperties properties) {
        log.info("Easy-ES initialized with addresses: {}", properties.getAddress());
    }
} 
package com.hnuit.skilio.server.config;

import com.hnuit.skilio.common.properties.MinIOProperties;
import com.hnuit.skilio.common.utils.MinIOUtils;

import lombok.Data;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import javax.annotation.Resource;


@Configuration
@Data
public class MinIOConfig {

    @Resource
    private MinIOProperties minIOProperties;

    @Bean
    public MinIOUtils creatMinioClient() {
        return new MinIOUtils(minIOProperties.getEndpoint(),
                minIOProperties.getBucketName(),
                minIOProperties.getAccessKey(),
                minIOProperties.getSecretKey(),
                minIOProperties.getImgSize(),
                minIOProperties.getFileSize()
        );
    }

}

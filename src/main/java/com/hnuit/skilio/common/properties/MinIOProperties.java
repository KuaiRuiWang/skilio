package com.hnuit.skilio.common.properties;

import lombok.Data;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

@Component
@ConfigurationProperties(prefix = "skilio.minio")
@Data
public class MinIOProperties {

    private String endpoint;

    private String fileHost;

    private String bucketName;

    private String accessKey;

    private String secretKey;


    private Integer imgSize;

    private Integer fileSize;
}

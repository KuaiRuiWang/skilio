package com.hnuit.skilio;

import com.hnuit.skilio.common.utils.MinIOUtils;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

import javax.annotation.Resource;

@SpringBootTest
public class testMinIO {

    private MinIOUtils minIOUtils;

    @Test
    public void testGetUrl() throws Exception {
        String bucketName="skilio";
        String objectName="image/2025-03-14/82085868-43d7-47f0-b024-db63697e1b19.jpg";
        String presignedObjectUrl = minIOUtils.getPresignedObjectUrl(bucketName, objectName);
        System.out.println("presignedObjectUrl = " + presignedObjectUrl);

    }
}

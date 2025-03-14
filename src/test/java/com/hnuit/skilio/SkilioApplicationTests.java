package com.hnuit.skilio;

import com.hnuit.skilio.common.properties.JwtProperties;
import com.hnuit.skilio.common.properties.MinIOProperties;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

import javax.annotation.Resource;

@SpringBootTest
class SkilioApplicationTests {


    @Resource
    private MinIOProperties minIOProperties;
    @Resource
    private JwtProperties jwtProperties;
    @Test
    public void testMinIO(){
        System.out.println("minIOProperties = " + minIOProperties.toString());
        System.out.println("jwtProperties = " + jwtProperties.toString());
    }
}

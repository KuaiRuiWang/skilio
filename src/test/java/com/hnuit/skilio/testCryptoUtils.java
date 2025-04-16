package com.hnuit.skilio;

import com.alibaba.fastjson2.JSON;
import com.hnuit.skilio.common.utils.PasswordEncryption;
import lombok.extern.slf4j.Slf4j;
import org.junit.jupiter.api.Test;
import org.springframework.amqp.core.Queue;
import org.springframework.amqp.rabbit.core.RabbitAdmin;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.boot.test.context.SpringBootTest;

import javax.annotation.Resource;
import java.util.HashMap;
import java.util.Map;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@Slf4j
public class testCryptoUtils {


    @Resource
    private RabbitAdmin rabbitAdmin;

    @Resource
    private  RabbitTemplate rabbitTemplate;
    @Test
    public void testEncrypt() {
        String generateRandomKey = PasswordEncryption.generateRandomKey();
        System.out.println("generateRandomKey = " + generateRandomKey);
        String plaintext = "123456";
        String password = "123456";
        String ciphertext = PasswordEncryption.encrypt(plaintext, password);
        System.out.println("明文：" + plaintext);
        System.out.println("密文：" + ciphertext);
        String plaintext2 = PasswordEncryption.decrypt(ciphertext, password);
        System.out.println("明文：" + plaintext2);

    }

    @Test
    public void testEncrypt2() {


        // 加密密钥（需安全存储）
        String encryptionKey = "tuhvvL/gKWW06ALGKH10/i2xwHaa13W9d/4ti8B610M=";

        // 解密字段
        String ciphertext = "gxUpQblNFez8bu54wmyx8C3QjdRubrrTM54SXziXh4BcQ9CtN6zLLl/uJNujeJDW";

        // 正确解密流程
        String decryptedText = PasswordEncryption.decrypt(ciphertext, encryptionKey);
        System.out.println("解密结果: " + decryptedText); // 应与realPlaintext一致
    }

    @Test
    public void testEncrypt3() {
        // 原始明文（要保护的数据）
        String realPlaintext = "133496";

        // 加密密钥（需安全存储）
        String encryptionKey = "tuhvvL/gKWW06ALGKH10/i2xwHaa13W9d/4ti8B610M=";

        // 正确加密流程
        String ciphertext = PasswordEncryption.encrypt(realPlaintext, encryptionKey);
        System.out.println("加密结果: " + ciphertext); // 输出包含salt+iv+ciphertext的Base64

        // 正确解密流程
        String decryptedText = PasswordEncryption.decrypt(ciphertext, encryptionKey);
        System.out.println("解密结果: " + decryptedText); // 应与realPlaintext一致
    }

    @Test
    public void  testVideoKey(){
        // 原始明文（要保护的数据）
        String realPlaintext = "1911355251000254465";

        // 加密密钥（需安全存储）
        String encryptionKey = "rZ+GR6N2ojVyptROBWNFRFOrylfPLbA7jDUTPkTbU/8=";

        String ciphertext = "HF1l1qOwWh9qetD8wPi/6lSrTDlZfsF8J91B/U7NHYOQKjVcdXay1025GwoEy6rnlaX9PoH1KNg3a9V04NVXvw==";

        // 正确解密流程
        String decryptedText = PasswordEncryption.decrypt(ciphertext, encryptionKey);
        System.out.println("解密结果: " + decryptedText); // 应与realPlaintext一致
        System.out.println("解密结果是否一致:"+realPlaintext.equals(decryptedText));
    }

    @Test
    public void  testVideoKey2(){
        // 创建队列名称
        String queueName = "skilio.video.queue";

        // 检查队列是否存在，不存在则创建
        if (rabbitAdmin.getQueueProperties(queueName) == null) {
            Queue skilioQueue = new Queue(queueName, true);
            rabbitAdmin.declareQueue(skilioQueue);
            log.info("创建消息队列: {}", queueName);
        }
        String toVideoKey = "HF1l1qOwWh9qetD8wPi/6lSrTDlZfsF8J91B/U7NHYOQKjVcdXay1025GwoEy6rnlaX9PoH1KNg3a9V04NVXvw==";

        Map<String, Object> queueMessageMap = new HashMap<>();
        queueMessageMap.put("type", "videoKey");
        queueMessageMap.put("videoKey", toVideoKey);
        queueMessageMap.put("host_id",1002);
        queueMessageMap.put("lecturer_id",1009);
        String queueMessage = JSON.toJSONString(queueMessageMap);
        // 将视频密钥发送到队列
        rabbitTemplate.convertAndSend(queueName, queueMessage);
    }

}

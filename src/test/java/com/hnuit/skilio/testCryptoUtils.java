package com.hnuit.skilio;

import com.hnuit.skilio.common.utils.PasswordEncryption;
import org.junit.jupiter.api.Test;

public class testCryptoUtils {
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


}

package com.hnuit.skilio.common.utils;

import javax.crypto.Cipher;
import javax.crypto.SecretKey;
import javax.crypto.SecretKeyFactory;
import javax.crypto.spec.IvParameterSpec;
import javax.crypto.spec.PBEKeySpec;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.security.spec.InvalidKeySpecException;
import java.security.spec.KeySpec;
import java.util.Base64;

public class PasswordEncryption {
    private static final String ALGORITHM = "AES/CBC/PKCS5Padding";
    private static final int KEY_LENGTH = 256;
    private static final int ITERATIONS = 65536;
    private static final int IV_LENGTH = 16; // 16 bytes for AES

    // 禁止实例化
    private PasswordEncryption() {
        throw new AssertionError("Cannot instantiate utility class");
    }

    /**
     * 加密字符串
     * @param plaintext 明文
     * @param password 加密密码
     * @return Base64编码的加密结果（包含IV）
     */
    public static String encrypt(String plaintext, String password) {
        try {
            // 生成随机盐
            byte[] salt = new byte[16];
            SecureRandom random = new SecureRandom();
            random.nextBytes(salt);

            // 生成密钥
            SecretKey secretKey = generateSecretKey(password, salt);

            // 生成随机IV
            byte[] iv = new byte[IV_LENGTH];
            random.nextBytes(iv);
            IvParameterSpec ivSpec = new IvParameterSpec(iv);

            // 加密
            Cipher cipher = Cipher.getInstance(ALGORITHM);
            cipher.init(Cipher.ENCRYPT_MODE, secretKey, ivSpec);
            byte[] ciphertextBytes = cipher.doFinal(plaintext.getBytes(StandardCharsets.UTF_8));

            // 组合salt + iv + ciphertext
            byte[] combined = new byte[salt.length + iv.length + ciphertextBytes.length];
            System.arraycopy(salt, 0, combined, 0, salt.length);
            System.arraycopy(iv, 0, combined, salt.length, iv.length);
            System.arraycopy(ciphertextBytes, 0, combined, salt.length + iv.length, ciphertextBytes.length);

            return Base64.getEncoder().encodeToString(combined);
        } catch (Exception e) {
            throw new CryptoException("加密失败", e);
        }
    }

    /**
     * 解密字符串
     * @param ciphertext Base64编码的加密结果（包含IV）
     * @param password 解密密码
     * @return 解密后的明文
     */
    public static String decrypt(String ciphertext, String password) {
        try {
            byte[] combined = Base64.getDecoder().decode(ciphertext);

            // 提取salt（前16字节）
            byte[] salt = new byte[16];
            System.arraycopy(combined, 0, salt, 0, salt.length);

            // 提取IV（接下来的16字节）
            byte[] iv = new byte[IV_LENGTH];
            System.arraycopy(combined, salt.length, iv, 0, iv.length);

            // 提取密文（剩余部分）
            byte[] encrypted = new byte[combined.length - salt.length - iv.length];
            System.arraycopy(combined, salt.length + iv.length, encrypted, 0, encrypted.length);

            // 生成密钥
            SecretKey secretKey = generateSecretKey(password, salt);

            // 解密
            Cipher cipher = Cipher.getInstance(ALGORITHM);
            cipher.init(Cipher.DECRYPT_MODE, secretKey, new IvParameterSpec(iv));
            byte[] plaintextBytes = cipher.doFinal(encrypted);

            return new String(plaintextBytes, StandardCharsets.UTF_8);
        } catch (Exception e) {
            throw new CryptoException("解密失败", e);
        }
    }

    /**
     * 生成密钥（使用PBKDF2WithHmacSHA256）
     */
    private static SecretKey generateSecretKey(String password, byte[] salt)
            throws NoSuchAlgorithmException, InvalidKeySpecException {
        SecretKeyFactory factory = SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256");
        KeySpec spec = new PBEKeySpec(
                password.toCharArray(),
                salt,
                ITERATIONS,
                KEY_LENGTH
        );
        SecretKey tmp = factory.generateSecret(spec);
        return new SecretKeySpec(tmp.getEncoded(), "AES");
    }

    /**
     * 生成随机加密密码（Base64编码）
     */
    public static String generateRandomKey() {
        try {
            SecureRandom random = new SecureRandom();
            byte[] key = new byte[KEY_LENGTH / 8];
            random.nextBytes(key);
            return Base64.getEncoder().encodeToString(key);
        } catch (Exception e) {
            throw new CryptoException("密钥生成失败", e);
        }
    }

    // 自定义加密异常
    public static class CryptoException extends RuntimeException {
        public CryptoException(String message, Throwable cause) {
            super(message, cause);
        }
    }
}

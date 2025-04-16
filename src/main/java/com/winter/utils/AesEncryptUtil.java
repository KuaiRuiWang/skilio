package com.winter.utils;

import org.bouncycastle.jce.provider.BouncyCastleProvider;

import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.spec.IvParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.AlgorithmParameters;
import java.security.Key;
import java.security.Security;

/**
 * AES对称加密工具类
 * 提供AES-128/CBC/PKCS7Padding模式的加密和解密功能
 * 用于敏感数据的加密保护，如密码、用户信息等
 */
public class AesEncryptUtil {
    /** AES加密密钥，固定16字节 */
    private static final String KEY = "nLfSadFxVbjeW2OJ";

    /** 算法/模式/填充方式 */
    private static final String ALGORITHMSTR = "AES/CBC/PKCS7Padding";
    
    /** CBC模式的初始化向量，固定16字节 */
    private static final String IV = "123456789abcdefg";

    /**
     * 静态初始化块，添加BouncyCastle作为安全提供者
     * 提供对PKCS7Padding的支持
     */
    static {
        Security.addProvider(new BouncyCastleProvider());
    }
    
    /**
     * 加密字符串数据
     * 使用AES-128/CBC/PKCS7Padding算法将明文加密为Base64编码的密文
     *
     * @param content 要加密的明文字符串
     * @return Base64编码的密文
     * @throws Exception 加密过程中的异常
     */
    public static String encrypt(String content) throws Exception {
        KeyGenerator kgen = KeyGenerator.getInstance("AES");
        kgen.init(128);  // 使用128位密钥
        Security.addProvider(new BouncyCastleProvider());
        Cipher cipher = Cipher.getInstance(ALGORITHMSTR);
        byte[] aseKey = KEY.getBytes();
        Key key = new SecretKeySpec(aseKey, "AES");
        AlgorithmParameters _iv = generateIV(IV.getBytes());
        cipher.init(Cipher.ENCRYPT_MODE, key, _iv);
        byte[] b = cipher.doFinal(content.getBytes(StandardCharsets.UTF_8));
        // 采用base64算法进行转码,避免出现中文乱码
        return org.apache.commons.codec.binary.Base64.encodeBase64String(b);
    }

    /**
     * 生成初始化向量
     * CBC模式需要一个16字节的初始化向量
     *
     * @param iv 初始化向量字节数组
     * @return 算法参数对象，包含初始化向量
     * @throws Exception 生成过程中的异常
     */
    public static AlgorithmParameters generateIV(byte[] iv) throws Exception {
        // iv 为一个 16 字节的数组，这里采用和 iOS 端一样的构造方法，数据全为0
        // Arrays.fill(iv, (byte) 0x00);
        AlgorithmParameters params = AlgorithmParameters.getInstance("AES");
        params.init(new IvParameterSpec(iv));
        return params;
    }

    /**
     * 解密字符串数据
     * 将Base64编码的密文解密为原始明文
     *
     * @param encrypted Base64编码的密文
     * @return 解密后的明文
     * @throws Exception 解密过程中的异常
     */
    public static String decrypt(String encrypted) throws Exception {
        String result = null;
        byte[] encrypted64 = org.apache.commons.codec.binary.Base64.decodeBase64(encrypted);
        byte[] key64 = KEY.getBytes();
        byte[] iv64 = IV.getBytes();
        Security.addProvider(new BouncyCastleProvider());
        KeyGenerator.getInstance("AES").init(128);
        result = new String(decrypt(encrypted64, key64, generateIV(iv64)), StandardCharsets.UTF_8);
        return result;
    }
    
    /**
     * 解密字节数组数据
     * 核心解密方法，处理原始字节数据
     *
     * @param encryptedData 加密的字节数组
     * @param keyBytes 密钥字节数组
     * @param iv 初始化向量参数
     * @return 解密后的字节数组
     * @throws Exception 解密过程中的异常
     */
    public static byte[] decrypt(byte[] encryptedData, byte[] keyBytes, AlgorithmParameters iv)
            throws Exception {
        Key key = new SecretKeySpec(keyBytes, "AES");
        Cipher cipher = Cipher.getInstance(ALGORITHMSTR);
        // 设置为解密模式
        cipher.init(Cipher.DECRYPT_MODE, key, iv);
        return cipher.doFinal(encryptedData);
    }
}

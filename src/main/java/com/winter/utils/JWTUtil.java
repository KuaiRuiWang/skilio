package com.winter.utils;

import com.alibaba.fastjson.JSON;
import com.auth0.jwt.JWT;
import com.auth0.jwt.JWTVerifier;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTDecodeException;
import com.auth0.jwt.interfaces.DecodedJWT;

import java.util.Date;

/**
 * JWT工具类
 * 提供JWT令牌的创建、验证和解析功能
 * 用于用户身份验证和会议鉴权
 * 
 * @author Mr_Li
 */
public class JWTUtil {
    /** 令牌签名密钥 */
    private static final String TOKEN_SECRET = "ZY78C6Sd3v";
    /** 令牌有效期（12小时，单位：毫秒） */
    private static final long EXPIRE_TIME = 12L * 3600L * 1000L;

    /**
     * 创建JWT令牌
     * 将对象序列化为JSON并嵌入到令牌中
     * 
     * @param <T> 数据对象类型
     * @param data 需要存储在令牌中的数据对象
     * @return 生成的JWT令牌字符串
     */
    public static <T>String sign(T data) {
        Date date;
        date = new Date(System.currentTimeMillis() + EXPIRE_TIME);
        Algorithm algorithm = Algorithm.HMAC256(TOKEN_SECRET);
        String jsonStr = JSON.toJSONString(data);
        return JWT.create()
                .withClaim("body", jsonStr)  // 将数据对象JSON存入令牌
                .withExpiresAt(date)         // 设置过期时间
                .sign(algorithm);            // 使用算法签名
    }

    /**
     * 从令牌中提取载荷数据并转换为指定类型的对象
     * 
     * @param <T> 目标对象类型
     * @param token JWT令牌
     * @param clazz 目标类的Class对象
     * @return 解析出的数据对象
     */
    public static <T>Object getPayload(String token, Class<T> clazz) {
        DecodedJWT jwt = JWT.decode(token);
        String jsonStr = jwt.getClaim("body").asString();
        Object result = JSON.parseObject(jsonStr, clazz);
        return result;
    }

    /**
     * 获取令牌的过期时间
     * 
     * @param token JWT令牌
     * @return 过期时间的时间戳，如果令牌格式错误则返回null
     */
    public static Long getExpireTime(String token) {
        try {
            DecodedJWT jwt = JWT.decode(token);
            Long exp = jwt.getExpiresAt().getTime();
            return exp;
        } catch (JWTDecodeException e) {
            return null;
        }
    }

    /**
     * 验证令牌是否有效
     * 检查令牌的签名和是否过期
     * 
     * @param token 要验证的JWT令牌
     * @return 如果令牌有效返回true，否则返回false
     */
    public static boolean verify(String token) {
        if(token == null) {
            return false;
        }
        try {
            Algorithm algorithm = Algorithm.HMAC256(TOKEN_SECRET);
            JWTVerifier verifier = JWT.require(algorithm).build();
            //效验TOKEN
            DecodedJWT jwt = verifier.verify(token);
            return true;
        } catch (Exception exception) {
            return false;
        }
    }
}

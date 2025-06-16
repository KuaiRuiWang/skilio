package com.hnuit.skilio.server.config;

import org.springframework.cache.CacheManager;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.cache.RedisCacheConfiguration;
import org.springframework.data.redis.cache.RedisCacheManager;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.serializer.GenericJackson2JsonRedisSerializer;
import org.springframework.data.redis.serializer.RedisSerializationContext;
import org.springframework.data.redis.serializer.StringRedisSerializer;

import java.time.Duration;
import java.util.HashMap;
import java.util.Map;

/**
 * 缓存配置类
 * 配置Redis缓存管理器和缓存策略
 */
@Configuration
@EnableCaching
public class CacheConfig {

  /**
   * 配置Redis缓存管理器
   */
  @Bean
  public CacheManager cacheManager(RedisConnectionFactory connectionFactory) {
    // 默认缓存配置
    RedisCacheConfiguration defaultConfig = RedisCacheConfiguration.defaultCacheConfig()
        .entryTtl(Duration.ofMinutes(30)) // 默认过期时间30分钟
        .serializeKeysWith(RedisSerializationContext.SerializationPair.fromSerializer(new StringRedisSerializer()))
        .serializeValuesWith(
            RedisSerializationContext.SerializationPair.fromSerializer(new GenericJackson2JsonRedisSerializer()))
        .disableCachingNullValues(); // 不缓存null值

    // 针对不同缓存名称设置不同的过期时间
    Map<String, RedisCacheConfiguration> cacheConfigurations = new HashMap<>();

    // 用户导航栏信息缓存 - 30分钟
    cacheConfigurations.put("userNavbar", defaultConfig.entryTtl(Duration.ofMinutes(30)));

    // 用户主页信息缓存 - 30分钟
    cacheConfigurations.put("userProfile", defaultConfig.entryTtl(Duration.ofMinutes(30)));

    // 排行榜数据缓存 - 10分钟
    cacheConfigurations.put("leaderboard", defaultConfig.entryTtl(Duration.ofMinutes(10)));

    // 用户排名信息缓存 - 10分钟
    cacheConfigurations.put("userRank", defaultConfig.entryTtl(Duration.ofMinutes(10)));

    // 技能币余额缓存 - 5分钟
    cacheConfigurations.put("skillcoinBalance", defaultConfig.entryTtl(Duration.ofMinutes(5)));

    return RedisCacheManager.builder(connectionFactory)
        .cacheDefaults(defaultConfig)
        .withInitialCacheConfigurations(cacheConfigurations)
        .build();
  }
}
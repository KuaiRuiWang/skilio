package com.hnuit.skilio.server.web.user.service.impl;

import com.hnuit.skilio.server.web.user.service.CacheMonitorService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;
import java.util.HashMap;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.TimeUnit;

/**
 * 缓存监控服务实现类
 * 提供Redis缓存监控和管理功能
 */
@Service
@Slf4j
public class CacheMonitorServiceImpl implements CacheMonitorService {

  @Resource
  private RedisTemplate<String, Object> redisTemplate;

  /**
   * 检查Redis连接状态
   */
  @Override
  public boolean isRedisConnected() {
    try {
      String testKey = "cache_monitor_test";
      redisTemplate.opsForValue().set(testKey, "test", 1, TimeUnit.SECONDS);
      String result = (String) redisTemplate.opsForValue().get(testKey);
      redisTemplate.delete(testKey);

      boolean connected = "test".equals(result);
      log.info("【缓存监控】Redis连接检查: {}", connected ? "正常" : "异常");
      return connected;
    } catch (Exception e) {
      log.error("【缓存监控】Redis连接检查失败", e);
      return false;
    }
  }

  /**
   * 获取指定缓存名称下的所有key
   */
  @Override
  public Set<String> getCacheKeys(String cacheName) {
    try {
      String pattern = cacheName + "::*";
      Set<String> keys = redisTemplate.keys(pattern);
      log.info("【缓存监控】缓存 {} 下有 {} 个key", cacheName, keys != null ? keys.size() : 0);
      return keys;
    } catch (Exception e) {
      log.error("【缓存监控】获取缓存key失败，缓存名称: {}", cacheName, e);
      return Set.of();
    }
  }

  /**
   * 获取缓存统计信息
   */
  @Override
  public Map<String, Object> getCacheStatistics() {
    Map<String, Object> statistics = new HashMap<>();

    try {
      // 统计各类缓存的数量
      statistics.put("userNavbar_count", getCacheKeys("userNavbar").size());
      statistics.put("userProfile_count", getCacheKeys("userProfile").size());
      statistics.put("leaderboard_count", getCacheKeys("leaderboard").size());
      statistics.put("userRank_count", getCacheKeys("userRank").size());
      statistics.put("skillcoinBalance_count", getCacheKeys("skillcoinBalance").size());

      // Redis连接状态
      statistics.put("redis_connected", isRedisConnected());

      // 总缓存数量
      Set<String> allKeys = redisTemplate.keys("*");
      statistics.put("total_cache_count", allKeys != null ? allKeys.size() : 0);

      log.info("【缓存监控】缓存统计信息: {}", statistics);
      return statistics;
    } catch (Exception e) {
      log.error("【缓存监控】获取缓存统计信息失败", e);
      statistics.put("error", "获取统计信息失败: " + e.getMessage());
      return statistics;
    }
  }

  /**
   * 检查指定key是否存在缓存
   */
  @Override
  public boolean existsCache(String key) {
    try {
      Boolean exists = redisTemplate.hasKey(key);
      boolean result = exists != null && exists;
      log.info("【缓存监控】检查缓存key存在性: {} -> {}", key, result ? "存在" : "不存在");
      return result;
    } catch (Exception e) {
      log.error("【缓存监控】检查缓存key存在性失败: {}", key, e);
      return false;
    }
  }

  /**
   * 获取指定key的过期时间
   */
  @Override
  public long getTtl(String key) {
    try {
      Long ttl = redisTemplate.getExpire(key, TimeUnit.SECONDS);
      long result = ttl != null ? ttl : -2;
      log.info("【缓存监控】获取缓存TTL: {} -> {}秒", key, result);
      return result;
    } catch (Exception e) {
      log.error("【缓存监控】获取缓存TTL失败: {}", key, e);
      return -2;
    }
  }

  /**
   * 手动清除指定模式的缓存
   */
  @Override
  public long clearCacheByPattern(String pattern) {
    try {
      Set<String> keys = redisTemplate.keys(pattern);
      if (keys != null && !keys.isEmpty()) {
        Long deleted = redisTemplate.delete(keys);
        long result = deleted != null ? deleted : 0;
        log.info("【缓存监控】清除缓存: 模式={}, 清除数量={}", pattern, result);
        return result;
      } else {
        log.info("【缓存监控】清除缓存: 模式={}, 未找到匹配的key", pattern);
        return 0;
      }
    } catch (Exception e) {
      log.error("【缓存监控】清除缓存失败: 模式={}", pattern, e);
      return 0;
    }
  }

  /**
   * 打印缓存详细信息（调试用）
   *
   * @param cacheName 缓存名称
   */
  public void printCacheDetails(String cacheName) {
    log.info("【缓存详情】开始检查缓存: {}", cacheName);

    Set<String> keys = getCacheKeys(cacheName);
    if (keys != null && !keys.isEmpty()) {
      for (String key : keys) {
        long ttl = getTtl(key);
        Object value = redisTemplate.opsForValue().get(key);
        log.info("【缓存详情】Key: {}, TTL: {}秒, Value类型: {}",
            key, ttl, value != null ? value.getClass().getSimpleName() : "null");
      }
    } else {
      log.info("【缓存详情】缓存 {} 为空", cacheName);
    }
  }
}
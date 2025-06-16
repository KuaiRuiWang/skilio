package com.hnuit.skilio.server.web.user.service;

import java.util.Map;
import java.util.Set;

/**
 * 缓存监控服务接口
 * 用于监控Redis缓存状态和统计信息
 */
public interface CacheMonitorService {

  /**
   * 检查Redis连接状态
   *
   * @return 连接是否正常
   */
  boolean isRedisConnected();

  /**
   * 获取指定缓存名称下的所有key
   *
   * @param cacheName 缓存名称
   * @return key集合
   */
  Set<String> getCacheKeys(String cacheName);

  /**
   * 获取缓存统计信息
   *
   * @return 缓存统计信息
   */
  Map<String, Object> getCacheStatistics();

  /**
   * 检查指定key是否存在缓存
   *
   * @param key 缓存key
   * @return 是否存在
   */
  boolean existsCache(String key);

  /**
   * 获取指定key的过期时间
   *
   * @param key 缓存key
   * @return 过期时间（秒），-1表示永不过期，-2表示key不存在
   */
  long getTtl(String key);

  /**
   * 手动清除指定模式的缓存
   *
   * @param pattern 缓存key模式，如 "userProfile::*"
   * @return 清除的key数量
   */
  long clearCacheByPattern(String pattern);
}
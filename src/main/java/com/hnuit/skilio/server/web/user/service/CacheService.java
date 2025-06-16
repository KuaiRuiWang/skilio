package com.hnuit.skilio.server.web.user.service;

/**
 * 缓存服务接口
 * 统一管理缓存操作
 */
public interface CacheService {

  /**
   * 清除用户相关缓存
   *
   * @param userId 用户ID
   */
  void evictUserCache(Long userId);

  /**
   * 清除当前用户导航栏缓存
   */
  void evictCurrentUserNavbarCache();

  /**
   * 清除排行榜相关缓存
   */
  void evictLeaderboardCache();

  /**
   * 清除指定用户的排名缓存
   *
   * @param userId 用户ID
   */
  void evictUserRankCache(Long userId);

  /**
   * 清除技能币余额缓存
   *
   * @param userId 用户ID
   */
  void evictSkillcoinBalanceCache(Long userId);

  /**
   * 当用户信息发生变更时，清除相关缓存
   *
   * @param userId 用户ID
   */
  void evictUserRelatedCache(Long userId);

  /**
   * 当排行榜数据发生变更时，清除相关缓存
   */
  void evictLeaderboardRelatedCache();
}
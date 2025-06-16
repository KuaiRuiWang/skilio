package com.hnuit.skilio.server.web.user.service.impl;

import com.hnuit.skilio.server.web.user.service.CacheService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;

/**
 * 缓存服务实现类
 * 统一管理缓存操作
 */
@Service
@Slf4j
public class CacheServiceImpl implements CacheService {

  @Resource
  private UserDomainServiceImpl userDomainService;

  @Resource
  private LeaderBoardDomainServiceImpl leaderBoardDomainService;

  /**
   * 清除用户相关缓存
   *
   * @param userId 用户ID
   */
  @Override
  public void evictUserCache(Long userId) {
    log.info("清除用户 {} 相关缓存", userId);
    userDomainService.evictUserCache(userId);
  }

  /**
   * 清除当前用户导航栏缓存
   */
  @Override
  public void evictCurrentUserNavbarCache() {
    log.info("清除当前用户导航栏缓存");
    userDomainService.evictCurrentUserNavbarCache();
  }

  /**
   * 清除排行榜相关缓存
   */
  @Override
  public void evictLeaderboardCache() {
    log.info("清除排行榜相关缓存");
    leaderBoardDomainService.evictLeaderboardCache();
  }

  /**
   * 清除指定用户的排名缓存
   *
   * @param userId 用户ID
   */
  @Override
  public void evictUserRankCache(Long userId) {
    log.info("清除用户 {} 的排名缓存", userId);
    leaderBoardDomainService.evictUserRankCache(userId);
  }

  /**
   * 清除技能币余额缓存
   *
   * @param userId 用户ID
   */
  @Override
  @CacheEvict(value = "skillcoinBalance", key = "#userId")
  public void evictSkillcoinBalanceCache(Long userId) {
    log.info("清除用户 {} 的技能币余额缓存", userId);
  }

  /**
   * 当用户信息发生变更时，清除相关缓存
   *
   * @param userId 用户ID
   */
  public void evictUserRelatedCache(Long userId) {
    log.info("清除用户 {} 的所有相关缓存", userId);
    evictUserCache(userId);
    evictUserRankCache(userId);
    evictSkillcoinBalanceCache(userId);
  }

  /**
   * 当排行榜数据发生变更时，清除相关缓存
   */
  public void evictLeaderboardRelatedCache() {
    log.info("清除排行榜相关的所有缓存");
    evictLeaderboardCache();
  }
}
package com.hnuit.skilio.server.web.user.docs;

import com.hnuit.skilio.server.web.user.service.CacheService;
import com.hnuit.skilio.server.web.user.service.CacheMonitorService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import javax.annotation.Resource;

/**
 * 缓存使用示例类
 * 展示如何在业务逻辑中正确使用缓存
 */
@Component
@Slf4j
public class CacheUsageExample {

  @Resource
  private CacheService cacheService;

  @Resource
  private CacheMonitorService cacheMonitorService;

  /**
   * 示例1：用户信息更新后清除缓存
   * 当用户修改个人信息时，需要清除相关缓存
   */
  public void exampleUserInfoUpdate(Long userId) {
    try {
      // 1. 执行用户信息更新业务逻辑
      // userService.updateUserInfo(userId, userInfo);

      // 2. 清除用户相关缓存
      cacheService.evictUserRelatedCache(userId);

      log.info("用户 {} 信息更新成功，缓存已清除", userId);
    } catch (Exception e) {
      log.error("用户信息更新失败", e);
    }
  }

  /**
   * 示例2：技能币余额变动后清除缓存
   * 当用户技能币余额发生变化时，需要清除相关缓存
   */
  public void exampleSkillcoinBalanceChange(Long userId) {
    try {
      // 1. 执行技能币余额变更业务逻辑
      // skillcoinService.updateBalance(userId, amount);

      // 2. 清除技能币余额缓存
      cacheService.evictSkillcoinBalanceCache(userId);

      // 3. 清除用户导航栏缓存（因为导航栏显示技能币余额）
      if (isCurrentUser(userId)) {
        cacheService.evictCurrentUserNavbarCache();
      }

      // 4. 如果技能币余额影响排行榜，清除排行榜缓存
      cacheService.evictLeaderboardRelatedCache();

      log.info("用户 {} 技能币余额变更成功，相关缓存已清除", userId);
    } catch (Exception e) {
      log.error("技能币余额变更失败", e);
    }
  }

  /**
   * 示例3：课程发布后清除缓存
   * 当用户发布新课程时，需要清除排行榜缓存
   */
  public void exampleCoursePublish(Long userId) {
    try {
      // 1. 执行课程发布业务逻辑
      // courseService.publishCourse(courseInfo);

      // 2. 更新用户排行榜数据
      // leaderboardService.updateUserStats(userId);

      // 3. 清除排行榜相关缓存
      cacheService.evictLeaderboardRelatedCache();

      // 4. 清除用户主页缓存（因为主页显示课程统计）
      cacheService.evictUserCache(userId);

      log.info("用户 {} 课程发布成功，相关缓存已清除", userId);
    } catch (Exception e) {
      log.error("课程发布失败", e);
    }
  }

  /**
   * 示例4：批量清除缓存
   * 当系统进行批量数据更新时，可能需要清除多个用户的缓存
   */
  public void exampleBatchCacheClear(Long[] userIds) {
    try {
      // 1. 执行批量业务逻辑
      // batchService.updateUsers(userIds);

      // 2. 批量清除用户缓存
      for (Long userId : userIds) {
        cacheService.evictUserRelatedCache(userId);
      }

      // 3. 清除排行榜缓存
      cacheService.evictLeaderboardRelatedCache();

      log.info("批量更新完成，已清除 {} 个用户的相关缓存", userIds.length);
    } catch (Exception e) {
      log.error("批量更新失败", e);
    }
  }

  /**
   * 示例5：缓存监控和测试
   * 监控缓存状态和性能
   */
  public void exampleCacheMonitoring() {
    try {
      log.info("开始缓存监控测试");

      // 1. 检查Redis连接
      boolean connected = cacheMonitorService.isRedisConnected();
      log.info("Redis连接状态: {}", connected ? "正常" : "异常");

      // 2. 获取缓存统计信息
      var statistics = cacheMonitorService.getCacheStatistics();
      log.info("缓存统计信息: {}", statistics);

      // 3. 检查特定缓存是否存在
      boolean userCacheExists = cacheMonitorService.existsCache("userProfile::123");
      log.info("用户123缓存存在: {}", userCacheExists);

      // 4. 获取缓存过期时间
      long ttl = cacheMonitorService.getTtl("userProfile::123");
      log.info("用户123缓存TTL: {}秒", ttl);

      log.info("缓存监控测试完成");
    } catch (Exception e) {
      log.error("缓存监控测试失败", e);
    }
  }

  /**
   * 判断是否为当前用户
   */
  private boolean isCurrentUser(Long userId) {
    // 这里应该实现判断逻辑
    // return BaseContext.getCurrentId().equals(userId);
    return false;
  }
}

/*
 * 缓存使用最佳实践：
 * 
 * 1. 缓存策略：
 * - 用户信息缓存：30分钟过期，适合相对稳定的数据
 * - 排行榜缓存：10分钟过期，数据更新较频繁
 * - 技能币余额缓存：5分钟过期，变动频繁
 * 
 * 2. 缓存清除时机：
 * - 数据更新后立即清除相关缓存
 * - 避免缓存与数据库数据不一致
 * - 考虑缓存之间的关联关系
 * 
 * 3. 缓存Key设计：
 * - 使用有意义的前缀
 * - 包含必要的参数信息
 * - 避免Key冲突
 * 
 * 4. 异常处理：
 * - 缓存操作失败不应影响主业务
 * - 记录缓存操作日志
 * - 提供降级方案
 * 
 * 5. 性能优化：
 * - 合理设置过期时间
 * - 避免缓存雪崩和穿透
 * - 监控缓存命中率
 */
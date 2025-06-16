package com.hnuit.skilio.server.web.user.controller;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.user.service.CacheMonitorService;
import com.hnuit.skilio.server.web.user.service.CacheService;
import io.swagger.annotations.Api;
import io.swagger.annotations.ApiOperation;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import java.util.Map;
import java.util.Set;

/**
 * 缓存测试控制器
 * 用于测试和监控Redis缓存功能
 */
@Slf4j
@Api(tags = "缓存测试接口")
@RestController
@RequestMapping("/api/v1/cache/test")
public class CacheTestController {

    @Resource
    private CacheMonitorService cacheMonitorService;

    @Resource
    private CacheService cacheService;

    /**
     * 检查Redis连接状态
     */
    @GetMapping("/connection")
    @ApiOperation(value = "检查Redis连接", notes = "检查Redis服务器连接状态")
    public Result<Boolean> checkConnection() {
        log.info("【缓存】检查Redis连接状态");
        boolean connected = cacheMonitorService.isRedisConnected();
        return Result.success(connected);
    }

    /**
     * 获取缓存统计信息
     */
    @GetMapping("/statistics")
    @ApiOperation(value = "获取缓存统计", notes = "获取所有缓存的统计信息")
    public Result<Map<String, Object>> getCacheStatistics() {
        log.info("【缓存】获取缓存统计信息");
        Map<String, Object> statistics = cacheMonitorService.getCacheStatistics();
        return Result.success(statistics);
    }

    /**
     * 获取指定缓存的所有key
     */
    @GetMapping("/keys/{cacheName}")
    @ApiOperation(value = "获取缓存keys", notes = "获取指定缓存名称下的所有key")
    public Result<Set<String>> getCacheKeys(@PathVariable String cacheName) {
        log.info("【缓存】获取缓存keys: {}", cacheName);
        Set<String> keys = cacheMonitorService.getCacheKeys(cacheName);
        return Result.success(keys);
    }

    /**
     * 检查指定key是否存在
     */
    @GetMapping("/exists")
    @ApiOperation(value = "检查缓存key", notes = "检查指定key是否存在缓存")
    public Result<Boolean> existsCache(@RequestParam String key) {
        log.info("【缓存】检查缓存key存在性: {}", key);
        boolean exists = cacheMonitorService.existsCache(key);
        return Result.success(exists);
    }

    /**
     * 获取指定key的过期时间
     */
    @GetMapping("/ttl")
    @ApiOperation(value = "获取缓存TTL", notes = "获取指定key的过期时间")
    public Result<Long> getTtl(@RequestParam String key) {
        log.info("【缓存】获取缓存TTL: {}", key);
        long ttl = cacheMonitorService.getTtl(key);
        return Result.success(ttl);
    }

    /**
     * 清除指定模式的缓存
     */
    @DeleteMapping("/clear")
    @ApiOperation(value = "清除缓存", notes = "根据模式清除缓存，如 userProfile::*")
    public Result<Long> clearCache(@RequestParam String pattern) {
        log.info("【缓存】清除缓存: {}", pattern);
        long count = cacheMonitorService.clearCacheByPattern(pattern);
        return Result.success(count);
    }

    /**
     * 清除用户相关缓存
     */
    @DeleteMapping("/clear/user/{userId}")
    @ApiOperation(value = "清除用户缓存", notes = "清除指定用户的所有相关缓存")
    public Result<String> clearUserCache(@PathVariable Long userId) {
        log.info("【缓存】清除用户缓存: {}", userId);
        cacheService.evictUserRelatedCache(userId);
        return Result.success("用户缓存清除成功");
    }

    /**
     * 清除排行榜缓存
     */
    @DeleteMapping("/clear/leaderboard")
    @ApiOperation(value = "清除排行榜缓存", notes = "清除所有排行榜相关缓存")
    public Result<String> clearLeaderboardCache() {
        log.info("【缓存】清除排行榜缓存");
        cacheService.evictLeaderboardRelatedCache();
        return Result.success("排行榜缓存清除成功");
    }

    /**
     * 打印缓存详细信息
     */
    @GetMapping("/details/{cacheName}")
    @ApiOperation(value = "打印缓存详情", notes = "在日志中打印指定缓存的详细信息")
    public Result<String> printCacheDetails(@PathVariable String cacheName) {
        log.info("【缓存】打印缓存详情: {}", cacheName);
        if (cacheMonitorService instanceof com.hnuit.skilio.server.web.user.service.impl.CacheMonitorServiceImpl) {
            ((com.hnuit.skilio.server.web.user.service.impl.CacheMonitorServiceImpl) cacheMonitorService)
                    .printCacheDetails(cacheName);
        }
        return Result.success("缓存详情已输出到日志");
    }

    /**
     * 测试缓存性能
     */
    @GetMapping("/performance/test")
    @ApiOperation(value = "缓存性能测试", notes = "执行简单的缓存性能测试")
    public Result<Map<String, Object>> performanceTest() {
        log.info("【缓存】开始缓存性能测试");

        Map<String, Object> result = new java.util.HashMap<>();

        // 测试Redis连接耗时
        long startTime = System.currentTimeMillis();
        boolean connected = cacheMonitorService.isRedisConnected();
        long connectionTime = System.currentTimeMillis() - startTime;

        result.put("redis_connected", connected);
        result.put("connection_time_ms", connectionTime);

        // 测试缓存统计耗时
        startTime = System.currentTimeMillis();
        Map<String, Object> stats = cacheMonitorService.getCacheStatistics();
        long statsTime = System.currentTimeMillis() - startTime;

        result.put("statistics_time_ms", statsTime);
        result.put("cache_statistics", stats);

        log.info("【缓存】性能测试完成: {}", result);
        return Result.success(result);
    }
}
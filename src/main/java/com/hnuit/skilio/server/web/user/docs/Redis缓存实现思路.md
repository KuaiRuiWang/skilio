# Redis 缓存实现思路

## 架构设计

### 核心组件

- **CacheService**: 缓存操作统一服务接口
- **CacheMonitorService**: 缓存监控服务
- **RedisTemplate**: Redis 操作模板
- **CacheManager**: Spring Cache 管理器

## 缓存配置

### RedisTemplate 配置

```java
@Bean
public RedisTemplate<String, Object> redisTemplate()
```

- **Key 序列化**: StringRedisSerializer
- **Value 序列化**: Jackson2JsonRedisSerializer
- **连接工厂**: RedisConnectionFactory

### CacheManager 配置

```java
@Bean
public CacheManager cacheManager()
```

- **默认 TTL**: 30 分钟
- **序列化方式**: JSON 格式
- **禁用 null 值缓存**

## 缓存策略

### 分类缓存策略

| 缓存类型         | TTL     | 用途           |
| ---------------- | ------- | -------------- |
| userNavbar       | 30 分钟 | 用户导航栏信息 |
| userProfile      | 30 分钟 | 用户主页信息   |
| leaderboard      | 10 分钟 | 排行榜数据     |
| userRank         | 10 分钟 | 用户排名信息   |
| skillcoinBalance | 5 分钟  | 技能币余额     |

### Key 命名规范

- **格式**: `缓存类型::参数`
- **示例**:
  - `userProfile::123`
  - `leaderboard::teach:1:10`
  - `skillcoinBalance::456`

## 缓存操作

### 自动缓存

```java
@Cacheable(value = "userProfile", key = "#userId")
public UserProfileVO getUserProfile(Long userId)
```

- 方法执行前检查缓存
- 缓存命中直接返回
- 缓存未命中执行方法并存储结果

### 缓存清除

```java
@CacheEvict(value = "userProfile", key = "#userId")
public void evictUserCache(Long userId)
```

- 单个 key 清除
- 批量清除: `allEntries = true`
- 条件清除: `condition`

## 缓存监控

### 连接检测

```java
public boolean isRedisConnected()
```

- 写入测试数据
- 读取并验证数据
- 清理测试数据

### 统计信息

```java
public Map<String, Object> getCacheStatistics()
```

- 各类缓存数量统计
- Redis 连接状态
- 总缓存数量

### Key 管理

```java
public Set<String> getCacheKeys(String cacheName)
public boolean existsCache(String key)
public long getTtl(String key)
```

## 缓存清除策略

### 数据更新时机

1. **用户信息变更**

   - 清除用户相关缓存
   - 清除排名缓存
   - 清除技能币缓存

2. **技能币变动**

   - 清除余额缓存
   - 清除导航栏缓存
   - 清除排行榜缓存

3. **课程发布**
   - 清除排行榜缓存
   - 清除用户主页缓存

### 级联清除

```java
public void evictUserRelatedCache(Long userId) {
    evictUserCache(userId);
    evictUserRankCache(userId);
    evictSkillcoinBalanceCache(userId);
}
```

## 最佳实践

### 缓存 Key 设计

- 使用有意义的前缀
- 包含必要参数信息
- 避免 Key 冲突
- 便于批量操作

### 异常处理

- 缓存操作失败不影响主业务
- 记录详细的操作日志
- 提供降级方案

### 性能优化

- 合理设置过期时间
- 避免缓存雪崩和穿透
- 监控缓存命中率

## 缓存更新模式

### Cache-Aside 模式

1. 查询时先查缓存
2. 缓存未命中查数据库
3. 将数据写入缓存
4. 更新时先更新数据库
5. 然后删除缓存

### Write-Through 模式

- 写入缓存的同时写入数据库
- 保证数据一致性
- 适用于写入频繁的场景

## 监控与运维

### 性能监控

```java
public Result<Map<String, Object>> performanceTest()
```

- 连接耗时测试
- 操作耗时统计
- 缓存命中率监控

### 运维操作

```java
public long clearCacheByPattern(String pattern)
```

- 按模式清除缓存
- 批量运维操作
- 紧急清理机制

## 容错机制

### Redis 不可用时

- 业务逻辑正常执行
- 直接访问数据库
- 记录降级日志

### 缓存穿透防护

- 空值缓存短时间
- 布隆过滤器
- 参数校验

### 缓存雪崩防护

- 设置随机过期时间
- 多级缓存
- 限流熔断

## 集群支持

### Redis 集群

- 主从复制
- 哨兵模式
- Cluster 模式

### 应用集群

- 缓存一致性
- 分布式锁
- 事件通知

## 扩展功能

### 缓存预热

- 系统启动时预加载热点数据
- 定时任务更新缓存
- 智能预测用户行为

### 缓存分级

- L1 缓存: 本地内存
- L2 缓存: Redis
- 多级缓存策略

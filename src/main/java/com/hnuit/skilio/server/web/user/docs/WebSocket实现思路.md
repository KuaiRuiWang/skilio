# WebSocket 实现思路

## 架构设计

### 核心组件

- **WebSocketServer**: WebSocket 连接管理器
- **WebSocketMessageProcessingService**: 消息处理服务
- **Session 管理**: 用户连接会话管理

## 连接管理

### 连接建立

```java
@OnOpen
public void onOpen(Session session, @PathParam("userId") String userId)
```

- 保存用户 session 到 sessionPool
- 添加 WebSocket 实例到 webSockets 集合
- 调用在线状态更新服务

### 连接断开

```java
@OnClose
public void onClose()
```

- 从 sessionPool 移除用户 session
- 从 webSockets 集合移除实例
- 更新用户离线状态

## 消息处理流程

### 消息接收与解析

1. **消息格式**: `接收者ID 消息内容`
2. **消息解析**:
   - 分割消息获取接收者 ID 和内容
   - 构建 JSON 格式的消息对象
   - 包含发送者、接收者、内容、时间戳

### 消息存储

- 保存到 `chat_message` 表
- 记录发送方、接收方、消息内容、会话 ID

### 消息转发

1. **在线用户**: 直接通过 WebSocket 推送
2. **离线用户**: 仅存储到数据库，等待用户上线后获取

## 消息类型

### 普通聊天消息

- 用户间一对一通信
- 实时消息推送
- 离线消息存储

### 通知消息

- 系统通知(如预约取消)
- 不存储数据库，直接转发
- 特殊标识: `isNotification: true`

## 连接池管理

### 数据结构

```java
// 存储所有WebSocket连接实例
CopyOnWriteArraySet<WebSocketServer> webSockets

// 存储用户ID与Session的映射
ConcurrentHashMap<String, Session> sessionPool
```

### 线程安全

- 使用线程安全的集合类
- 支持并发访问和修改

## 消息推送方式

### 单点消息

```java
public void sendOneMessage(String toUserId, String message)
```

- 根据用户 ID 查找对应 session
- 异步发送消息

### 广播消息

```java
public void sendAllMessage(String message)
```

- 向所有在线用户发送消息
- 遍历 webSockets 集合

### 多人消息

```java
public void sendMoreMessage(String[] userIds, String message)
```

- 向指定的多个用户发送消息

## 异常处理

### 连接异常

- 自动清理断开的连接
- 记录错误日志
- 不影响其他用户连接

### 消息发送异常

- 捕获发送失败的情况
- 记录异常信息
- 保证消息已存储到数据库

## 用户状态管理

### 在线状态

- 连接建立时设置为在线
- 更新最后活跃时间
- 存储到 `user_on` 表

### 离线状态

- 连接断开时设置为离线
- 更新最后离线时间

## 性能优化

### 异步处理

- 使用 `session.getAsyncRemote().sendText()` 异步发送
- 避免阻塞主线程

### 内存管理

- 及时清理断开的连接
- 使用写时复制集合减少锁竞争

## 安全考虑

### 用户验证

- 通过 URL 路径参数传递用户 ID
- 建议集成 JWT 等认证机制

### 消息校验

- 验证消息格式
- 防止恶意消息攻击

## 扩展性

### 集群部署

- 当前实现基于单机内存
- 集群环境需要考虑 Redis 等外部存储

### 消息类型扩展

- 支持多媒体消息
- 支持群聊功能
- 支持消息撤回等高级功能

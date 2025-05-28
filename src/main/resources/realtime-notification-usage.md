# 实时通知系统使用说明

## 概述

本实时通知系统基于 Redis 发布/订阅模式和 Server-Sent Events (SSE)技术，当用户创建课程时，会向所有在线用户推送实时通知。

## 架构设计

```
用户创建课程 → 发布消息到Redis → Redis消息监听器 → 推送到所有SSE连接 → 前端显示通知
```

## 核心组件

### 1. RealTimeNotificationDTO

实时通知数据传输对象，包含：

- 通知 ID、类型、用户信息
- 课程信息（ID、名称、类型、价格、描述）
- 创建时间和消息内容

### 2. RedisConfig

Redis 配置类，定义：

- RedisTemplate 配置
- 消息监听器容器
- 通知频道常量

### 3. RealTimeNotificationService

实时通知核心服务，负责：

- 发布课程创建通知到 Redis
- 管理 SSE 连接
- 广播消息到所有连接

### 4. NotificationMessageListener

Redis 消息监听器，监听通知频道并处理不同类型的通知

### 5. RealTimeNotificationController

提供 HTTP 接口：

- `/api/v1/notifications/sse` - 建立 SSE 连接
- `/api/v1/notifications/status` - 获取连接状态
- `/api/v1/notifications/test` - 发送测试通知
- `/api/v1/notifications/health` - 健康检查

## 使用方法

### 在课程创建服务中集成

```java
@Service
@RequiredArgsConstructor
public class CourseService {

    private final RealTimeNotificationService realTimeNotificationService;

    public void createCourse(CourseCreateDTO courseDTO) {
        // 1. 保存课程到数据库
        Course course = saveCourse(courseDTO);

        // 2. 发送实时通知
        realTimeNotificationService.publishCourseCreatedNotification(
            courseDTO.getUserId(),
            courseDTO.getUsername(),
            courseDTO.getAvatarUrl(),
            course.getId(),
            course.getName(),
            course.getType(),
            course.getSkillCoinPrice(),
            course.getDescription()
        );
    }
}
```

### 前端集成

#### 1. 建立 SSE 连接

```javascript
// 建立SSE连接
const eventSource = new EventSource('/api/v1/notifications/sse')

// 监听连接成功事件
eventSource.addEventListener('connected', function (event) {
  console.log('SSE连接建立成功:', event.data)
})

// 监听通知事件
eventSource.addEventListener('notification', function (event) {
  const notification = JSON.parse(event.data)
  showNotification(notification)
})

// 监听连接错误
eventSource.onerror = function (event) {
  console.error('SSE连接错误:', event)
}
```

#### 2. 显示通知

```javascript
function showNotification(notification) {
  // 根据通知类型显示不同样式的消息
  if (notification.type === 'COURSE_CREATED') {
    showCourseCreatedNotification(notification)
  }
}

function showCourseCreatedNotification(notification) {
  // 创建浮动消息元素
  const toast = document.createElement('div')
  toast.className = 'notification-toast'
  toast.innerHTML = `
        <div class="notification-content">
            <img src="${notification.avatarUrl}" alt="用户头像" class="avatar">
            <div class="message">
                <p class="main-text">${notification.message}</p>
                <p class="course-info">课程: ${notification.courseName}</p>
                <p class="price">价格: ${notification.skillCoinPrice} 技能币</p>
            </div>
            <button class="close-btn" onclick="closeNotification(this)">×</button>
        </div>
    `

  // 添加到页面并设置自动消失
  document.body.appendChild(toast)
  setTimeout(() => toast.remove(), 5000)
}
```

#### 3. CSS 样式

```css
.notification-toast {
  position: fixed;
  top: 20px;
  right: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  z-index: 10000;
  min-width: 320px;
  animation: slideIn 0.3s ease-out;
}

.notification-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.message {
  flex: 1;
}

.main-text {
  font-weight: 600;
  margin: 0 0 4px 0;
  font-size: 14px;
}

.course-info,
.price {
  margin: 2px 0;
  font-size: 12px;
  opacity: 0.9;
}

.close-btn {
  background: none;
  border: none;
  color: white;
  font-size: 20px;
  cursor: pointer;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(100%);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
```

## API 接口说明

### 1. 建立 SSE 连接

- **URL**: `GET /api/v1/notifications/sse`
- **Content-Type**: `text/event-stream`
- **描述**: 建立实时通知连接

### 2. 获取连接状态

- **URL**: `GET /api/v1/notifications/status`
- **返回**: 当前活跃连接数等状态信息

### 3. 发送测试通知

- **URL**: `POST /api/v1/notifications/test?message=测试消息`
- **描述**: 发送测试通知（仅用于开发测试）

### 4. 健康检查

- **URL**: `GET /api/v1/notifications/health`
- **返回**: 服务健康状态

## 配置说明

### Redis 配置

确保在 `application-dev.yml` 中配置了 Redis 连接信息：

```yaml
skilio:
  redis:
    host: 8.134.185.186
    port: 6379
    database: 10
    password: redis_FzS3EJ
```

### 频道配置

Redis 通知频道定义在 `RedisConfig.REAL_TIME_NOTIFICATION_CHANNEL`：

```java
public static final String REAL_TIME_NOTIFICATION_CHANNEL = "skilio:notification:realtime";
```

## 部署注意事项

1. **生产环境移除测试接口**：

   - 移除 `/api/v1/notifications/test` 接口
   - 删除相关测试代码

2. **连接数限制**：

   - 建议设置 SSE 连接数上限
   - 实现连接清理机制

3. **消息持久化**：

   - 考虑将重要通知持久化到数据库
   - 实现离线用户的通知推送

4. **负载均衡**：
   - 多实例部署时需要共享 SSE 连接状态
   - 使用 Redis Cluster 或分布式缓存

## 监控和运维

1. **连接监控**：

   - 定期检查活跃连接数
   - 监控连接异常和超时

2. **消息统计**：

   - 记录消息发送成功/失败数量
   - 监控消息处理延迟

3. **日志记录**：
   - 记录关键操作日志
   - 异常情况告警

## 扩展功能

1. **定向通知**：

   - 实现向特定用户发送通知
   - 支持用户分组通知

2. **通知历史**：

   - 保存用户通知历史
   - 提供通知查询接口

3. **通知设置**：
   - 用户通知偏好设置
   - 通知开关控制

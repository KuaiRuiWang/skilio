# WebSocket 测试指南

本文档提供了关于如何测试应用程序中的 WebSocket 功能的说明。

## 使用 WebSocket 测试页面

1. 启动你的应用服务器
2. 在浏览器中打开以下 URL：
   ```
   http://localhost:8080/websocket-test.html
   ```
3. 在"用户ID"字段中输入一个用户 ID（例如："123"）
4. 点击"连接"按钮建立 WebSocket 连接
5. 连接成功后，你可以使用"发送消息"按钮从客户端向服务器发送消息
6. 所有发送和接收的消息将显示在"消息记录"部分

## 测试WebSocket功能

测试页面提供了多种方式来测试WebSocket通信：

### 1. 客户端到服务器的消息发送

连接成功后，可以在主消息输入框中发送消息到服务器。

### 2. 发送消息给指定用户

可以在"发送消息给指定用户"区域输入目标用户ID和消息内容，点击发送按钮将消息发送给特定用户。

### 3. 发送消息给多个用户

可以在"发送消息给多个用户"区域输入多个用户ID（用逗号分隔）和消息内容，点击发送按钮将同一消息发送给多个用户。

### 4. 广播消息给所有用户

可以在"广播消息给所有用户"区域输入消息内容，点击广播按钮将消息发送给所有已连接的用户。

## 使用API测试服务器到客户端的通信

你也可以使用WebSocket测试控制器的API从服务器向已连接的客户端发送消息。以下是使用curl的一些示例：

### 向特定用户发送消息

```bash
curl -X POST "http://localhost:8080/api/websocket-test/send/123?message=服务器发来的消息"
```

### 向多个用户发送消息

```bash
curl -X POST "http://localhost:8080/api/websocket-test/send-multiple?userIds=123&userIds=456&message=发送给多个用户的消息"
```

### 向所有已连接的用户广播消息

```bash
curl -X POST "http://localhost:8080/api/websocket-test/broadcast?message=向所有用户广播的消息"
```

## 工作原理

1. WebSocket 服务器配置在端点 `/wxWebSocket/{userId}`
2. 当客户端连接时，它在 URL 中提供其用户 ID
3. 服务器维护一个会话池来跟踪所有已连接的客户端
4. 消息可以从服务器发送到客户端，从客户端发送到服务器，或者广播到所有客户端

## 故障排除

- 如果连接失败，请检查你的服务器是否正在运行以及 WebSocket 端点是否可访问
- 确保你连接时使用的用户 ID 有效
- 检查浏览器控制台中是否有任何与 WebSocket 相关的错误
- 验证你的服务器日志是否显示 WebSocket 连接尝试

## WebSocket 服务器实现

主要的 WebSocket 实现在 `WebSocketServer.java` 中，它提供了以下方法：
- 管理客户端连接（开启、关闭）
- 处理来自客户端的传入消息
- 向特定客户端发送消息或向所有客户端广播消息 
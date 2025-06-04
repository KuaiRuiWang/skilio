package com.hnuit.skilio.server.web.user.websocket;

import com.alibaba.fastjson2.JSONObject;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.hnuit.skilio.common.exception.BusinessException;
import com.hnuit.skilio.server.web.user.service.WebSocketMessageProcessingService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.ApplicationContext;
import org.springframework.context.ApplicationContextAware;
import org.springframework.stereotype.Component;

import javax.websocket.*;
import javax.websocket.server.PathParam;
import javax.websocket.server.ServerEndpoint;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArraySet;

/**
 * websocket操作类 - Web端实现
 */
@Component("userWebSocketServer")
@ServerEndpoint("/webSocket/{userId}")
@Slf4j
public class WebSocketServer implements ApplicationContextAware {

  private static ApplicationContext applicationContext;

  private WebSocketMessageProcessingService webSocketMessageProcessingService;

  @Override
  public void setApplicationContext(ApplicationContext applicationContext) {
    WebSocketServer.applicationContext = applicationContext;
  }

  private void initService() {
    if (webSocketMessageProcessingService == null) {
      webSocketMessageProcessingService = applicationContext.getBean(WebSocketMessageProcessingService.class);
    }
  }

  /**
   * 与某个客户端的连接会话，需要通过它来给客户端发送数据
   */
  private Session session;
  /**
   * 用户id
   */
  private String userId;
  /**
   * 用来存放每个客户端对应的MyWebSocket对象
   */
  private static CopyOnWriteArraySet<WebSocketServer> webSockets = new CopyOnWriteArraySet<>();
  /**
   * 用来存在线连接用户信息
   * 使用 static 使所有实列都是同一个map集合
   * ConcurrentHashMap是线程安全的
   */
  private static ConcurrentHashMap<String, Session> sessionPool = new ConcurrentHashMap<>();

  /**
   * 链接成功调用的方法
   */
  @OnOpen
  public void onOpen(Session session, @PathParam("userId") String userId) {
    try {
      // 1.将session进行保存
      this.session = session;
      this.userId = userId;
      webSockets.add(this);
      sessionPool.put(userId, session);
      log.info("Web用户:{}连接websocket，连接总数为:{}", userId, webSockets.size());
      initService();
      webSocketMessageProcessingService.online(userId);
    } catch (Exception e) {
      e.printStackTrace();
    }
  }

  /**
   * 链接关闭调用的方法
   */
  @OnClose
  public void onClose() {
    try {
      webSockets.remove(this);
      sessionPool.remove(this.userId);
      log.info("Web用户：{}的【websocket消息】连接断开，总数为:{}", userId, webSockets.size());
      webSocketMessageProcessingService.offline(userId);
    } catch (Exception e) {
    }
  }

  @OnMessage
  public void onMessage(String message, Session session) {
    try {
      log.info("【WebSocket消息】用户[{}]发来消息：{}", userId, message);

      // 初始化服务
      initService();

      // 尝试安全转换sessionId
      Long sessionIdLong;
      try {
        // 尝试将session.getId()哈希码转为Long
        sessionIdLong = (long) session.getId().hashCode();
      } catch (Exception e) {
        // 如果转换失败，使用时间戳作为备选
        sessionIdLong = System.currentTimeMillis();
        log.warn("无法将session.getId()转为Long，使用时间戳代替: {}", sessionIdLong);
      }

      // 构建消息对象
      JSONObject wsMessage = new JSONObject();
      wsMessage.put("type", "chat");
      wsMessage.put("fromUserId", userId);
      wsMessage.put("content", message);
      wsMessage.put("timestamp", System.currentTimeMillis());

      // 解析消息：第一个空格前的是接收者ID，空格后的是消息内容
      String[] parts = message.split(" ", 2);
      if (parts.length != 2) {
        throw new BusinessException("消息格式错误，请使用'接收者ID 消息内容'格式");
      }

      // 解析接收者ID和消息内容
      Long toUserId;
      String content;
      try {
        toUserId = Long.parseLong(parts[0].trim());
        content = parts[1].trim();
        wsMessage.put("toUserId", toUserId.toString());
        wsMessage.put("content", content);
      } catch (NumberFormatException e) {
        log.error("接收者ID格式错误: {}", parts[0]);
        throw new BusinessException("接收者ID必须是数字");
      }

      // 1. 存储消息到数据库
      webSocketMessageProcessingService.saveChatMessage(
          Long.parseLong(userId), // 发送方 user_id
          toUserId, // 接收方 to_user_id
          content, // 消息内容
          sessionIdLong // 会话 session_id
      );

      // 2. 转发消息给接收者
      String toUserIdStr = String.valueOf(toUserId);
      Session toUserSession = sessionPool.get(toUserIdStr);
      if (toUserSession != null && toUserSession.isOpen()) {
        // 发送格式化的消息
        toUserSession.getAsyncRemote().sendText(wsMessage.toString());
        log.info("消息已成功转发给用户[{}]: {}", toUserIdStr, wsMessage);
      } else {
        log.warn("用户[{}]不在线或会话已关闭，消息已存储到数据库", toUserIdStr);
      }

    } catch (BusinessException e) {
      log.warn("业务处理失败：{}", e.getMessage());
    } catch (Exception e) {
      log.error("系统异常", e);
    }
  }

  /**
   * 构建转发消息，添加发送方信息
   */
  private String buildForwardMessage(String content, String fromUserId) {
    try {
      JSONObject json = new JSONObject();
      json.put("fromUserId", fromUserId);
      json.put("content", content);
      json.put("timestamp", System.currentTimeMillis());

      String result = json.toJSONString();
      log.info("构建的转发消息: {}", result);
      return result;
    } catch (Exception e) {
      log.warn("构建转发消息失败，使用原始消息: {}", content, e);
      return content;
    }
  }

  // 从消息体解析接收者ID已不再需要，因为上面直接从JSON中获取了
  private Long parseReceiverId(String message) {
    // 假设消息格式为 JSON: {"toUserId":123, "content":"hello"}
    try {
      JSONObject json = JSONObject.parseObject(message);
      return json.getLong("toUserId");
    } catch (Exception e) {
      log.error("消息格式解析错误: {}", message, e);
      throw new BusinessException("消息格式错误");
    }
  }

  /**
   * 发送错误时的处理
   *
   * @param session
   * @param error
   */
  @OnError
  public void onError(Session session, Throwable error) {
    log.error("Web用户错误,原因:" + error.getMessage());
    error.printStackTrace();
  }

  /**
   * 此为广播消息
   */
  public void sendAllMessage(String message) {
    log.info("【Web websocket消息】广播消息:" + message);
    for (WebSocketServer webSocket : webSockets) {
      try {
        if (webSocket.session.isOpen()) {
          webSocket.session.getAsyncRemote().sendText(message);
        }
      } catch (Exception e) {
        e.printStackTrace();
      }
    }
  }

  /**
   * 此为单点消息
   */
  public void sendOneMessage(String toUserId, String message) {
    Session session = sessionPool.get(toUserId);
    if (session != null && session.isOpen()) {
      try {
        log.info("【Web websocket消息】 单点消息:" + message);
        session.getAsyncRemote().sendText(message);
      } catch (Exception e) {
        e.printStackTrace();
      }
    }
  }

  /**
   * 此为单点消息(多人)
   */
  public void sendMoreMessage(String[] userIds, String message) {
    for (String userId : userIds) {
      Session session = sessionPool.get(userId);
      if (session != null && session.isOpen()) {
        try {
          log.info("【Web websocket消息】 单点消息:" + message);
          session.getAsyncRemote().sendText(message);
        } catch (Exception e) {
          e.printStackTrace();
        }
      }
    }
  }
}
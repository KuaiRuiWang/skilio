package com.hnuit.skilio.server.web.user.websocket;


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

  /**
   * 收到客户端消息后调用的方法
   */
  @OnMessage
  public void onMessage(String message) {
    log.info("【Web websocket消息】收到客户端消息:" + message);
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
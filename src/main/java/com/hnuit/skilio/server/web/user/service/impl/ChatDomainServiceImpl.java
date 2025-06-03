package com.hnuit.skilio.server.web.user.service.impl;

import com.alibaba.fastjson2.JSON;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.hnuit.skilio.common.exception.BusinessException;
import com.hnuit.skilio.server.infra.basic.entity.ChatMessage;
import com.hnuit.skilio.server.infra.basic.entity.ChatSessions;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.infra.basic.service.IChatMessageService;
import com.hnuit.skilio.server.infra.basic.service.IChatSessionsService;
import com.hnuit.skilio.server.infra.basic.service.IUserService;
import com.hnuit.skilio.server.web.user.pojo.dto.SendMessageDTO;
import com.hnuit.skilio.server.web.user.pojo.vo.ChatHistoryVO;
import com.hnuit.skilio.server.web.user.pojo.vo.ChatSessionVO;
import com.hnuit.skilio.server.web.user.service.ChatDomainService;
import com.hnuit.skilio.server.web.user.websocket.WebSocketServer;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import javax.annotation.Resource;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;

/**
 * 聊天领域服务实现类
 * 实现聊天相关的业务逻辑
 */
@Service("userChatDomainService")
@Slf4j
public class ChatDomainServiceImpl implements ChatDomainService {

  @Resource
  private IChatSessionsService chatSessionsService;

  @Resource
  private IChatMessageService chatMessageService;

  @Resource
  private IUserService userService;

  @Resource(name = "userWebSocketServer")
  private WebSocketServer webSocketServer;

  /**
   * 获取用户的聊天会话列表
   * 
   * @param userId 用户ID
   * @return 聊天会话列表
   */
  @Override
  public List<ChatSessionVO> getChatSessions(String userId) {
    Long currentUserId = Long.parseLong(userId);
    log.info("开始为用户 {} 获取聊天会话列表", currentUserId);

    // 查询数据库，找到所有包含当前用户的聊天会话记录
    LambdaQueryWrapper<ChatSessions> queryWrapper = new LambdaQueryWrapper<>();
    queryWrapper.eq(ChatSessions::getUserBuyId, currentUserId)
        .or()
        .eq(ChatSessions::getUserSellId, currentUserId)
        .orderByDesc(ChatSessions::getUpdateTime);

    List<ChatSessions> sessions = chatSessionsService.list(queryWrapper);

    if (sessions.isEmpty()) {
      log.info("用户 {} 没有任何聊天会话", currentUserId);
      return new ArrayList<>();
    }
    log.info("为用户 {} 查询到 {} 个会话记录", currentUserId, sessions.size());

    // 收集所有聊天会话中对方用户的ID列表
    List<Long> opponentUserIds = sessions.stream()
        .map(session -> Objects.equals(session.getUserBuyId(), currentUserId) ? session.getUserSellId()
            : session.getUserBuyId())
        .distinct()
        .collect(Collectors.toList());

    // 批量查询对方用户信息
    final Map<Long, User> userMap = new HashMap<>();
    if (!opponentUserIds.isEmpty()) {
      List<User> users = userService.listByIds(opponentUserIds);
      if (!users.isEmpty()) {
        users.forEach(user -> userMap.put(user.getId(), user));
        log.info("成功获取到 {} 个对方用户的信息", userMap.size());
      } else {
        log.warn("未查询到任何对方用户信息");
      }
    }

    // 将查询到的会话实体和对方用户信息，映射为前端需要的VO
    return sessions.stream().map(session -> {
      ChatSessionVO vo = new ChatSessionVO();

      // 设置会话ID
      vo.setId(session.getId());

      // 确定对方用户的ID
      Long opponentUserId = Objects.equals(session.getUserBuyId(), currentUserId) ? session.getUserSellId()
          : session.getUserBuyId();
      User opponent = userMap.get(opponentUserId);

      // 填充对方用户信息到VO中
      if (opponent != null) {
        vo.setTargetId(String.valueOf(opponentUserId));
        vo.setTargetName(StringUtils.hasText(opponent.getName()) ? opponent.getName() : "用户" + opponentUserId);
        vo.setTargetAvatar(opponent.getAvatarUrl());
      } else {
        // 如果查询不到对方用户信息，提供默认值
        log.warn("未能查询到用户ID {} 的信息，会话ID: {}", opponentUserId, session.getId());
        vo.setTargetId(String.valueOf(opponentUserId));
        vo.setTargetName("未知用户");
        vo.setTargetAvatar("");
      }

      // 设置最后消息和未读数
      vo.setLastMessage(session.getLastMessage());
      vo.setUnreadCount(calculateUnreadCount(session.getId(), currentUserId));
      vo.setUpdateTime(session.getUpdateTime());
      vo.setTime(formatDisplayTime(session.getUpdateTime()));

      return vo;
    }).collect(Collectors.toList());
  }

  /**
   * 获取两个用户之间的聊天历史记录
   * 
   * @param userId   当前用户ID
   * @param targetId 目标用户ID
   * @param page     页码
   * @param size     每页记录数
   * @return 聊天历史记录和分页信息
   */
  @Override
  public Map<String, Object> getChatHistory(String userId, String targetId, Integer page, Integer size) {
    Long currentUserId = Long.parseLong(userId);
    Long targetUserId = Long.parseLong(targetId);
    log.info("获取用户 {} 和用户 {} 之间的聊天历史记录，页码：{}，每页记录数：{}", currentUserId, targetUserId, page, size);

    // 查找两个用户之间的所有会话
    LambdaQueryWrapper<ChatSessions> sessionQueryWrapper = new LambdaQueryWrapper<>();
    sessionQueryWrapper.and(wrapper -> wrapper
        .and(w -> w.eq(ChatSessions::getUserBuyId, currentUserId).eq(ChatSessions::getUserSellId, targetUserId))
        .or(w -> w.eq(ChatSessions::getUserBuyId, targetUserId).eq(ChatSessions::getUserSellId, currentUserId)));

    List<ChatSessions> sessions = chatSessionsService.list(sessionQueryWrapper);

    if (sessions.isEmpty()) {
      // 如果没有会话，创建一个新会话
      ChatSessions newSession = findOrCreateSession(currentUserId, targetUserId);
      sessions = Collections.singletonList(newSession);
    }

    log.info("找到用户 {} 和用户 {} 之间的 {} 个会话", currentUserId, targetUserId, sessions.size());

    // 收集所有会话ID
    List<Long> sessionIds = sessions.stream()
        .map(ChatSessions::getId)
        .collect(Collectors.toList());

    // 查询所有会话的聊天历史记录
    Page<ChatMessage> messagePage = new Page<>(page, size);
    LambdaQueryWrapper<ChatMessage> queryWrapper = new LambdaQueryWrapper<>();
    queryWrapper.in(ChatMessage::getSessionId, sessionIds)
        .orderByDesc(ChatMessage::getCreateTime);

    Page<ChatMessage> resultPage = chatMessageService.page(messagePage, queryWrapper);

    // 转换为VO
    List<ChatHistoryVO> historyList = resultPage.getRecords().stream().map(message -> {
      ChatHistoryVO vo = new ChatHistoryVO();
      BeanUtils.copyProperties(message, vo);
      vo.setFromUserId(String.valueOf(message.getUserId()));
      vo.setToUserId(String.valueOf(message.getToUserId()));
      vo.setContent(message.getMessage());
      vo.setIsRead(false);
      return vo;
    }).collect(Collectors.toList());

    // 构建返回结果
    Map<String, Object> result = new HashMap<>();
    result.put("records", historyList);
    result.put("total", resultPage.getTotal());
    result.put("pages", resultPage.getPages());
    result.put("current", resultPage.getCurrent());
    result.put("size", resultPage.getSize());

    return result;
  }

  /**
   * 发送聊天消息
   * 
   * @param messageDTO 消息DTO
   */
  @Override
  @Transactional
  public void sendMessage(SendMessageDTO messageDTO) {
    Long fromUserId = Long.parseLong(messageDTO.getFromUserId());
    Long toUserId = Long.parseLong(messageDTO.getToUserId());
    log.info("用户 {} 向用户 {} 发送消息: {}", fromUserId, toUserId, messageDTO.getContent());

    if (fromUserId.equals(toUserId)) {
      throw new BusinessException("不能给自己发送消息");
    }

    // 查找或创建会话，确保使用最新的会话
    ChatSessions session = findOrCreateSession(fromUserId, toUserId);

    // 创建消息
    ChatMessage message = ChatMessage.builder()
        .sessionId(session.getId())
        .userId(fromUserId)
        .toUserId(toUserId)
        .message(messageDTO.getContent())
        .createTime(LocalDateTime.now())
        .build();

    // 保存消息
    chatMessageService.save(message);

    // 更新会话的最后消息和时间
    session.setLastMessage(messageDTO.getContent());
    session.setUpdateTime(LocalDateTime.now());
    chatSessionsService.updateById(session);

    // 通过WebSocket推送消息
    String wsMessage = JSON.toJSONString(Map.of(
        "type", "chat",
        "fromUserId", messageDTO.getFromUserId(),
        "toUserId", messageDTO.getToUserId(),
        "content", messageDTO.getContent(),
        "sessionId", session.getId(),
        "time", messageDTO.getTime() != null ? messageDTO.getTime() : System.currentTimeMillis()));

    webSocketServer.sendOneMessage(messageDTO.getToUserId(), wsMessage);
  }

  /**
   * 标记消息为已读
   * 
   * @param userId   当前用户ID
   * @param targetId 目标用户ID
   */
  @Override
  @Transactional
  public void markMessagesAsRead(String userId, String targetId) {
    Long currentUserId = Long.parseLong(userId);
    Long targetUserId = Long.parseLong(targetId);
    log.info("标记用户 {} 发送给用户 {} 的消息为已读", targetUserId, currentUserId);

    // 查找会话
    ChatSessions session = findSession(currentUserId, targetUserId);
    if (session == null) {
      log.info("未找到用户 {} 和用户 {} 之间的会话", currentUserId, targetUserId);
      return;
    }

    // 由于ChatMessage没有isRead字段，我们可以考虑通过删除消息或其他方式来标记已读
    // 这里我们可以记录日志，表示已读操作
    log.info("用户 {} 已读来自用户 {} 的所有消息，会话ID: {}", currentUserId, targetUserId, session.getId());

    // 如果后续需要添加已读功能，可以在ChatMessage表中添加isRead字段，或创建单独的已读记录表
  }

  /**
   * 创建或获取聊天会话
   * 
   * @param userId   当前用户ID
   * @param targetId 目标用户ID
   * @return 聊天会话
   */
  @Override
  @Transactional
  public ChatSessionVO createOrGetChatSession(String userId, String targetId) {
    Long currentUserId = Long.parseLong(userId);
    Long targetUserId = Long.parseLong(targetId);
    log.info("创建或获取用户 {} 和用户 {} 之间的聊天会话", currentUserId, targetUserId);

    // 查找或创建会话
    ChatSessions session = findOrCreateSession(currentUserId, targetUserId);

    // 查询目标用户信息
    User targetUser = userService.getById(targetUserId);

    // 构建返回结果
    ChatSessionVO vo = new ChatSessionVO();
    vo.setId(session.getId());
    vo.setTargetId(targetId);
    vo.setTargetName(
        targetUser != null ? (StringUtils.hasText(targetUser.getName()) ? targetUser.getName() : "用户" + targetId)
            : "未知用户");
    vo.setTargetAvatar(targetUser != null ? targetUser.getAvatarUrl() : "");
    vo.setLastMessage(session.getLastMessage());
    vo.setUnreadCount(calculateUnreadCount(session.getId(), currentUserId));
    vo.setUpdateTime(session.getUpdateTime());
    vo.setTime(formatDisplayTime(session.getUpdateTime()));

    return vo;
  }

  /**
   * 计算未读消息数
   * 
   * @param sessionId 会话ID
   * @param userId    用户ID
   * @return 未读消息数
   */
  private int calculateUnreadCount(Long sessionId, Long userId) {
    LambdaQueryWrapper<ChatMessage> queryWrapper = new LambdaQueryWrapper<>();
    queryWrapper.eq(ChatMessage::getSessionId, sessionId)
        .eq(ChatMessage::getToUserId, userId);

    return (int) chatMessageService.count(queryWrapper);
  }

  /**
   * 格式化时间用于前端列表展示
   * 
   * @param dateTime LocalDateTime对象
   * @return 格式化后的时间字符串
   */
  private String formatDisplayTime(LocalDateTime dateTime) {
    if (dateTime == null)
      return "";

    LocalDateTime now = LocalDateTime.now();

    // 今天的消息显示时分
    if (dateTime.toLocalDate().equals(now.toLocalDate())) {
      return dateTime.format(DateTimeFormatter.ofPattern("HH:mm"));
    }

    // 昨天的消息显示"昨天"
    if (dateTime.toLocalDate().equals(now.toLocalDate().minusDays(1))) {
      return "昨天";
    }

    // 一周内的消息显示星期几
    if (dateTime.isAfter(now.minusDays(7))) {
      String[] weekdays = { "周日", "周一", "周二", "周三", "周四", "周五", "周六" };
      int dayOfWeek = dateTime.getDayOfWeek().getValue() % 7;
      return weekdays[dayOfWeek];
    }

    // 其他显示年月日
    return dateTime.format(DateTimeFormatter.ofPattern("yyyy-MM-dd"));
  }

  /**
   * 查找两个用户之间的会话
   * 
   * @param userId1 用户1ID
   * @param userId2 用户2ID
   * @return 会话对象，如果不存在则返回null
   */
  private ChatSessions findSession(Long userId1, Long userId2) {
    LambdaQueryWrapper<ChatSessions> queryWrapper = new LambdaQueryWrapper<>();
    queryWrapper.and(wrapper -> wrapper
        .and(w -> w.eq(ChatSessions::getUserBuyId, userId1).eq(ChatSessions::getUserSellId, userId2))
        .or(w -> w.eq(ChatSessions::getUserBuyId, userId2).eq(ChatSessions::getUserSellId, userId1)));

    // 使用list()而不是getOne()，因为可能存在多个会话记录
    List<ChatSessions> sessions = chatSessionsService.list(queryWrapper);
    return sessions.isEmpty() ? null : sessions.get(0);
  }

  /**
   * 查找或创建两个用户之间的会话
   * 
   * @param userId1 用户1ID
   * @param userId2 用户2ID
   * @return 会话对象
   */
  private ChatSessions findOrCreateSession(Long userId1, Long userId2) {
    // 先查找现有会话
    LambdaQueryWrapper<ChatSessions> queryWrapper = new LambdaQueryWrapper<>();
    queryWrapper.and(wrapper -> wrapper
        .and(w -> w.eq(ChatSessions::getUserBuyId, userId1).eq(ChatSessions::getUserSellId, userId2))
        .or(w -> w.eq(ChatSessions::getUserBuyId, userId2).eq(ChatSessions::getUserSellId, userId1)))
        .orderByDesc(ChatSessions::getUpdateTime);

    // 获取所有匹配的会话
    List<ChatSessions> sessions = chatSessionsService.list(queryWrapper);

    // 如果存在会话，返回最新的一个
    if (!sessions.isEmpty()) {
      log.info("找到用户 {} 和用户 {} 之间的 {} 个会话，使用最新的会话 ID: {}",
          userId1, userId2, sessions.size(), sessions.get(0).getId());
      return sessions.get(0);
    }

    // 如果会话不存在，创建新会话
    ChatSessions session = ChatSessions.builder()
        .userBuyId(userId1)
        .userSellId(userId2)
        .lastMessage("")
        .courseId(0L) // 添加默认课程ID
        .updateTime(LocalDateTime.now())
        .build();

    chatSessionsService.save(session);
    log.info("为用户 {} 和用户 {} 创建新的聊天会话，ID: {}", userId1, userId2, session.getId());

    return session;
  }
}
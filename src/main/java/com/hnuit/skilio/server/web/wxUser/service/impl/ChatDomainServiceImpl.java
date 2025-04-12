package com.hnuit.skilio.server.web.wxUser.service.impl;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONObject;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.conditions.update.LambdaUpdateWrapper;
import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.common.exception.BusinessException;
// 假设存在 UserContext 工具类用于获取当前用户ID
// import com.hnuit.skilio.common.utils.UserContext;
import com.hnuit.skilio.server.infra.basic.entity.ChatMessage;
import com.hnuit.skilio.server.infra.basic.entity.ChatSessions;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.infra.basic.service.IChatMessageService;
import com.hnuit.skilio.server.infra.basic.service.IChatSessionsService;
import com.hnuit.skilio.server.infra.basic.service.ISkillCoursesService;
import com.hnuit.skilio.server.infra.basic.service.IUserService;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.CreateSessionsDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.ChatLastMessageVO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.UnreadChatVO;
import com.hnuit.skilio.server.web.wxUser.service.ChatDomainService;
import com.hnuit.skilio.server.web.wxUser.websocket.WebSocketServer;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.CollectionUtils;
import org.springframework.util.StringUtils;

import javax.annotation.Resource;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.function.Function;
import java.util.stream.Collectors;

/**
 * 聊天领域服务实现类
 * 负责处理聊天相关的核心业务逻辑，包括会话管理、消息发送、消息查询等。
 */
@Service
@Slf4j
public class ChatDomainServiceImpl implements ChatDomainService {

    @Resource
    private IChatSessionsService chatSessionsService;

    @Resource
    private IChatMessageService chatMessageService;

    @Resource
    private IUserService userService;

    @Resource
    private WebSocketServer webSocketServer;

    @Resource
    private ISkillCoursesService skillCoursesService;

    /**
     * 获取当前登录用户的ID
     * 使用BaseContext获取当前用户ID
     *
     * @return 当前用户ID
     */
    private Long getCurrentUserId() {
        return BaseContext.getCurrentId();
    }

    /**
     * 获取当前用户的聊天会话列表
     * 查询数据库中与当前用户相关的聊天会话，并获取每个会话的最后一条消息、对方用户信息以及未读消息数。
     *
     * @return List<ChatLastMessageVO> 聊天会话列表，包含前端展示所需信息
     */
    @Override
    public List<ChatLastMessageVO> getChatSessionsList() {
        Long currentUserId = getCurrentUserId();
        log.info("开始为用户 {} 获取聊天会话列表", currentUserId);

        // 1. 查询数据库，找到所有包含当前用户的聊天会话记录
        // 根据ChatSessions实体类的实际字段，这里需要使用userBuyId和userSellId
        LambdaQueryWrapper<ChatSessions> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(ChatSessions::getUserBuyId, currentUserId)
                    .or()
                    .eq(ChatSessions::getUserSellId, currentUserId)
                    .orderByDesc(ChatSessions::getUpdateTime);

        List<ChatSessions> sessions = chatSessionsService.list(queryWrapper);

        if (CollectionUtils.isEmpty(sessions)) {
            log.info("用户 {} 没有任何聊天会话", currentUserId);
            return new ArrayList<>();
        }
        log.info("为用户 {} 查询到 {} 个会话记录", currentUserId, sessions.size());

        // 2. 收集所有聊天会话中对方用户的ID列表
        List<Long> opponentUserIds = sessions.stream()
                .map(session -> Objects.equals(session.getUserBuyId(), currentUserId) ? session.getUserSellId() : session.getUserBuyId())
                .distinct()
                .collect(Collectors.toList());

        // 3. 批量查询对方用户信息
        Map<Long, User> userMap = new HashMap<>();
        if (!CollectionUtils.isEmpty(opponentUserIds)) {
            List<User> users = userService.listByIds(opponentUserIds);
            if (!CollectionUtils.isEmpty(users)) {
                userMap = users.stream().collect(Collectors.toMap(User::getId, Function.identity()));
                log.info("成功获取到 {} 个对方用户的信息", userMap.size());
            } else {
                log.warn("未查询到任何对方用户信息");
            }
        }

        // 4. 将查询到的会话实体(ChatSessions)和对方用户信息，映射为前端需要的VO(ChatLastMessageVO)
        Map<Long, User> finalUserMap = userMap;
        return sessions.stream().map(session -> {
            ChatLastMessageVO vo = new ChatLastMessageVO();
            
            // 根据ChatLastMessageVO的字段设置属性
            vo.setId(session.getId());
            
            // 确定对方用户的ID
            Long opponentUserId = Objects.equals(session.getUserBuyId(), currentUserId) ? session.getUserSellId() : session.getUserBuyId();
            User opponent = finalUserMap.get(opponentUserId);

            // 填充对方用户信息到VO中
            if (opponent != null) {
                vo.setToUserId(opponentUserId);
                vo.setToUserName(StringUtils.hasText(opponent.getName()) ? opponent.getName() : "用户" + opponentUserId);
                vo.setToUserAvatarUrl(opponent.getAvatarUrl());
                
                // 设置课程相关信息
                vo.setCourseId(session.getCourseId());
                // 课程名称可能需要从其他服务获取，这里临时设置为空
                vo.setCourseName(skillCoursesService.getById(session.getCourseId()).getCourseName());
            } else {
                // 如果查询不到对方用户信息，提供默认值
                log.warn("未能查询到用户ID {} 的信息，会话ID: {}", opponentUserId, session.getId());
                vo.setToUserId(opponentUserId);
                vo.setToUserName("未知用户");
                vo.setToUserAvatarUrl("");
                vo.setCourseId(session.getCourseId());
                vo.setCourseName("");
            }

            // 设置最后消息和未读数
            vo.setLastMessage(session.getLastMessage());
            vo.setUnReadCount(calculateUnreadCountForUser(session.getId(), currentUserId));
            vo.setUpdateTime(session.getUpdateTime());
            
            // 如果前端需要time字段作为格式化后的字符串，可以单独添加到VO
            // 但是ChatLastMessageVO本身没有time字段，可能需要根据实际情况添加

            return vo;
        }).collect(Collectors.toList());
    }

     /**
      * 计算指定用户在指定会话中的未读消息数量
      * @param sessionId 会话ID
      * @param userId 用户ID
      * @return 未读消息数
      */
     private int calculateUnreadCountForUser(Long sessionId, Long userId) {
        LambdaQueryWrapper<ChatMessage> unreadQuery = new LambdaQueryWrapper<>();
        // 需要修改为匹配ChatMessage实体的实际字段。ChatMessage使用userId作为发送者，toUserId作为接收者
        unreadQuery.eq(ChatMessage::getSessionId, sessionId)
                   .eq(ChatMessage::getToUserId, userId);
                   
        // ChatMessage可能没有readStatus字段，可能需要通过其他方式（如单独的已读表）来判断
        // 这里暂时简单计算所有发给该用户的消息数量
        return (int) chatMessageService.count(unreadQuery);
    }

     /**
      * 格式化时间用于前端列表展示
      * @param dateTime LocalDateTime 对象
      * @return 格式化后的时间字符串
      */
     private String formatDisplayTime(LocalDateTime dateTime) {
         if (dateTime == null) return "";
         return dateTime.format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
     }

    /**
     * 发送单条消息
     * 1. 校验发送者和接收者。
     * 2. 查找或创建发送者和接收者之间的聊天会话。
     * 3. 将消息保存到数据库。
     * 4. 更新会话的最后消息和时间。
     * 5. 通过WebSocket将消息实时推送给在线的接收者。
     *
     * @param toUserId 接收者用户ID
     * @param message 消息内容，前端发送的是JSON格式字符串，包含chatId、chatMessage等信息
     */
    @Override
    @Transactional
    public void sendOneMessage(Long toUserId, String message) {
        Long fromUserId = getCurrentUserId();
        log.info("用户 {} 尝试向用户 {} 发送消息: {}", fromUserId, toUserId, message);

        if (fromUserId.equals(toUserId)) {
            throw new BusinessException("不能给自己发送消息");
        }

        // 解析消息内容 - 前端发送的是JSON格式字符串，包含chatId、chatMessage等信息
        JSONObject messageJson;
        String actualMessage; // 实际的消息文本内容
        Long chatId = null;  // 会话ID
        Long courseId = null; // 课程ID
        
        try {
            messageJson = JSON.parseObject(message);
            log.info("解析消息JSON成功: {}", messageJson);
            
            // 提取实际的消息内容
            actualMessage = messageJson.getString("chatMessage");
            
            // 提取chatId（如果存在）
            if (messageJson.containsKey("chatId") && StringUtils.hasText(messageJson.getString("chatId"))) {
                try {
                    chatId = Long.parseLong(messageJson.getString("chatId"));
                } catch (NumberFormatException e) {
                    log.warn("消息中的chatId格式无效: {}", messageJson.getString("chatId"));
                }
            }
            
            // 提取courseId（如果存在）
            if (messageJson.containsKey("courseId") && StringUtils.hasText(messageJson.getString("courseId"))) {
                try {
                    courseId = Long.parseLong(messageJson.getString("courseId"));
                } catch (NumberFormatException e) {
                    log.warn("消息中的courseId格式无效: {}", messageJson.getString("courseId"));
                }
            }
            
            if (actualMessage == null || actualMessage.trim().isEmpty()) {
                log.error("消息内容为空，无法发送");
                throw new BusinessException("消息内容不能为空");
            }
            
        } catch (Exception e) {
            log.warn("消息格式不是有效的JSON，将使用原始消息内容: {}", message, e);
            actualMessage = message; // 如果解析失败，使用原始消息
        }

        // 1. 查找或创建会话
        ChatSessions session;
        if (chatId != null) {
            // 如果提供了chatId，尝试直接获取会话
            session = chatSessionsService.getById(chatId);
            if (session == null) {
                log.warn("指定的会话ID {} 不存在，将创建新会话", chatId);
                session = findOrCreateSession(fromUserId, toUserId, courseId,actualMessage);
            }
        } else {
            // 如果没有提供chatId，创建或查找会话
            session = findOrCreateSession(fromUserId, toUserId, courseId,actualMessage);
        }
        
        log.info("获取到会话ID: {}", session.getId());

        // 2. 创建并保存聊天消息实体
        ChatMessage chatMessage = ChatMessage.builder()
            .sessionId(session.getId())
            .userId(fromUserId)     // 发送者ID
            .toUserId(toUserId)     // 接收者ID
            .message(actualMessage) // 实际消息内容
            .createTime(LocalDateTime.now())
            .build();

        boolean saved = chatMessageService.save(chatMessage);
        if (!saved || chatMessage.getId() == null) {
             log.error("保存聊天消息失败，发送者: {}, 接收者: {}", fromUserId, toUserId);
             throw new BusinessException("发送消息失败，无法保存消息");
        }
        log.info("消息成功保存到数据库，消息ID: {}", chatMessage.getId());

        // 3. 更新会话实体的最后消息内容和最后更新时间
        session.setLastMessage(actualMessage);
        session.setUpdateTime(LocalDateTime.now());
        boolean updated = chatSessionsService.updateById(session);
        if (!updated) {
             log.error("更新会话 {} 的最后消息时间失败，消息ID: {}", session.getId(), chatMessage.getId());
        } else {
             log.info("成功更新会话 {} 的最后消息时间和内容", session.getId());
        }

        // 4. 通过WebSocket推送消息给接收方 (如果对方在线)
        try {
            // 直接将原始消息转发给接收者，保持与前端的格式一致
            log.info("准备通过WebSocket向用户 {} 推送消息: {}", toUserId, message);
            webSocketServer.sendOneMessage(String.valueOf(toUserId), message);
            log.info("WebSocket消息已尝试推送给用户 {}", toUserId);
        } catch (Exception e) {
            log.error("推送WebSocket消息给用户 {} 失败", toUserId, e);
        }
    }

    /**
     * 获取指定会话中当前用户的未读聊天记录
     *
     * @param sessionId 会话ID (String类型，来自URL路径参数)
     * @return List<UnreadChatVO> 未读消息列表
     */
    @Override
    public List<UnreadChatVO> getUnreadChatRecords(String sessionId) {
        Long currentUserId = getCurrentUserId();
        Long sessionIdLong;
        try {
            sessionIdLong = Long.parseLong(sessionId);
        } catch (NumberFormatException e) {
            log.error("无效的会话ID格式: {}", sessionId);
            throw new BusinessException("无效的会话ID格式");
        }

        log.info("开始为用户 {} 获取会话 {} 的未读消息记录", currentUserId, sessionIdLong);

        // 获取当前会话中发送给当前用户的所有消息
        // 注意：这里假设所有消息都是未读的。根据实际需求，可能需要添加已读状态的条件
        LambdaQueryWrapper<ChatMessage> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(ChatMessage::getSessionId, sessionIdLong)
                    .eq(ChatMessage::getToUserId, currentUserId)
                    .orderByAsc(ChatMessage::getCreateTime);

        List<ChatMessage> messages = chatMessageService.list(queryWrapper);
        log.info("在会话 {} 中为用户 {} 查询到 {} 条未读消息", sessionIdLong, currentUserId, messages.size());

        // 转换为VO
        return messages.stream().map(message -> {
            UnreadChatVO vo = new UnreadChatVO();
            // 根据UnreadChatVO的实际字段设置
            vo.setMessage(message.getMessage());
            vo.setCreateTime(message.getCreateTime());
            // 如果UnreadChatVO需要设置其他属性，可以在此处添加
            return vo;
        }).collect(Collectors.toList());
    }

    /**
     * 将指定会话中当前用户的所有未读消息标记为已读
     * 实现方式：查询接收者为当前用户的所有消息，然后直接删除这些消息
     * 这种设计中，消息接收并已读后就不再保存在数据库中
     *
     * @param sessionId 会话ID (String类型，来自URL路径参数)
     */
    @Override
    @Transactional
    public void markAsRead(String sessionId) {
        Long currentUserId = getCurrentUserId();
        Long sessionIdLong;
        try {
            sessionIdLong = Long.parseLong(sessionId);
        } catch (NumberFormatException e) {
            log.error("无效的会话ID格式: {}", sessionId);
            throw new BusinessException("无效的会话ID格式");
        }

        log.info("用户 {} 尝试将会话 {} 中的消息标记为已读（删除已读消息）", currentUserId, sessionIdLong);

        // 1. 查询接收者为当前用户的所有消息
        LambdaQueryWrapper<ChatMessage> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(ChatMessage::getSessionId, sessionIdLong)
                    .eq(ChatMessage::getToUserId, currentUserId);

        // 2. 获取消息ID列表
        List<ChatMessage> messages = chatMessageService.list(queryWrapper);
        log.info("找到 {} 条接收者为用户 {} 的消息", messages.size(), currentUserId);

        if (CollectionUtils.isEmpty(messages)) {
            log.info("会话 {} 中没有接收者为用户 {} 的消息，无需处理", sessionIdLong, currentUserId);
            return;
        }

        // 3. 收集消息ID
        List<Long> messageIds = messages.stream()
                .map(ChatMessage::getId)
                .collect(Collectors.toList());

        // 4. 删除这些消息
        boolean removed = chatMessageService.removeByIds(messageIds);

        if (removed) {
            log.info("成功删除会话 {} 中接收者为用户 {} 的 {} 条消息", 
                    sessionIdLong, currentUserId, messageIds.size());
        } else {
            log.warn("删除会话 {} 中接收者为用户 {} 的消息失败", sessionIdLong, currentUserId);
        }
        
        // 5. 通知前端消息已删除（可选）
        try {
            // 可以向前端发送一个 WebSocket 消息，通知消息已删除
            Map<String, Object> notification = new HashMap<>();
            notification.put("type", "messages_cleared");
            notification.put("sessionId", sessionId);
            notification.put("count", messageIds.size());
            
            String message = JSON.toJSONString(notification);
            webSocketServer.sendOneMessage(String.valueOf(currentUserId), message);
            log.info("已通知用户 {} 会话 {} 的消息已清除", currentUserId, sessionId);
        } catch (Exception e) {
            log.error("通知用户消息已清除失败: {}", e.getMessage());
            // 不影响主流程，只记录日志
        }
    }

    /**
     * 创建（或查找）一个聊天会话
     * 主要用于从课程页面发起聊天，确保用户之间存在一个会话记录。
     * 如果会话已存在，则不做任何操作；如果不存在，则创建新的会话记录。
     * 创建成功后，会通过WebSocket通知对方用户有新的会话建立。
     *
     * @param createSessionsDTO 包含对方用户ID (toUserId) 和 课程ID (courseId) 的DTO
     */
    @Override
    @Transactional
    public void createSessions(CreateSessionsDTO createSessionsDTO) {
        Long currentUserId = getCurrentUserId();
        Long toUserId = createSessionsDTO.getToUserId();
        Long courseId = createSessionsDTO.getCourseId();

        log.info("用户 {} 尝试与用户 {} 创建（或查找）会话，关联课程ID: {}", currentUserId, toUserId, courseId);

        if (currentUserId.equals(toUserId)) {
             throw new BusinessException("不能和自己创建聊天会话");
        }

        // 调用辅助方法查找或创建会话
        ChatSessions session = findOrCreateSession(currentUserId, toUserId, courseId,createSessionsDTO.getMessage());

        log.info("成功获取（或创建）会话，会话ID: {}", session.getId());

        // 通过WebSocket通知对方用户（toUserId）有新的会话建立
        try {
            Map<String, Object> notificationPayload = new HashMap<>();
            notificationPayload.put("type", "new_session");
            notificationPayload.put("chatId", String.valueOf(session.getId()));
            notificationPayload.put("sessionId", String.valueOf(session.getId()));
            notificationPayload.put("fromUserId", currentUserId);
            
            // 尝试获取发起者信息
            User creator = userService.getById(currentUserId);
            if (creator != null) {
                 notificationPayload.put("creatorName", StringUtils.hasText(creator.getUsername()) ? creator.getUsername() : "用户"+currentUserId);
                 notificationPayload.put("creatorAvatar", creator.getAvatarUrl());
            } else {
                 log.warn("无法获取创建者 {} 的信息用于新会话通知", currentUserId);
                 notificationPayload.put("creatorName", "用户" + currentUserId);
                 notificationPayload.put("creatorAvatar", "");
            }
            notificationPayload.put("courseId", courseId);
            notificationPayload.put("lastMessage", createSessionsDTO.getMessage());
            String jsonNotification = JSON.toJSONString(notificationPayload);
            log.info("准备向用户 {} 发送新会话建立通知: {}", toUserId, jsonNotification);
            webSocketServer.sendOneMessage(String.valueOf(toUserId), jsonNotification);
            log.info("新会话通知已尝试推送给用户 {}", toUserId);
        } catch (Exception e) {
            log.error("发送新会话通知给用户 {} 失败", toUserId, e);
        }
    }

    /**
     * 查找或创建两个用户之间的聊天会话
     * 
     * @param buyerId 买方用户ID
     * @param sellerId 卖方用户ID
     * @param courseId 关联的课程ID (可选)
     * @return 找到的或新创建的 ChatSessions 实体
     */
    private ChatSessions findOrCreateSession(Long buyerId, Long sellerId, Long courseId,String message) {
        // 注意：根据实际业务逻辑确定buyer和seller，这里简化为第一个参数是买方，第二个是卖方
        
        // 构建查询条件
        LambdaQueryWrapper<ChatSessions> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(ChatSessions::getUserBuyId, buyerId)
                    .eq(ChatSessions::getUserSellId, sellerId);

        // 如果有特定课程上下文，也需要匹配课程ID
        if (courseId != null) {
            queryWrapper.eq(ChatSessions::getCourseId, courseId);
        }

        // 尝试查询已存在的会话
        List<ChatSessions> existingSessions = chatSessionsService.list(queryWrapper);
        
        // 检查是否存在会话
        if (!existingSessions.isEmpty()) {
            // 如果会话已存在，直接返回第一个
            log.debug("找到已存在的会话，买方用户: {}, 卖方用户: {}, 会话ID: {}", buyerId, sellerId, existingSessions.get(0).getId());
            return existingSessions.get(0);
        } else {
            // 如果会话不存在，创建新的会话记录
            log.info("未找到现有会话，将为买方用户 {} 和卖方用户 {} 创建新会话。关联课程ID: {}", buyerId, sellerId, courseId);
            
            // 使用Builder模式创建ChatSessions对象
            ChatSessions newSession = ChatSessions.builder()
                .userBuyId(buyerId)
                .userSellId(sellerId)
                .courseId(courseId)
                .lastMessage(message)
                .updateTime(LocalDateTime.now())
                .build();

            boolean saved = chatSessionsService.save(newSession);
            if (!saved || newSession.getId() == null) {
                log.error("创建新会话失败，买方用户: {}, 卖方用户: {}, 课程ID: {}", buyerId, sellerId, courseId);
                throw new BusinessException("创建聊天会话失败");
            }
            log.info("成功创建新会话，会话ID: {}", newSession.getId());
            return newSession;
        }
    }
} 
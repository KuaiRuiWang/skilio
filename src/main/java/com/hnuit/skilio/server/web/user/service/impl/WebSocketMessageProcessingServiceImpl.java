package com.hnuit.skilio.server.web.user.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.hnuit.skilio.server.infra.basic.entity.ChatMessage;
import com.hnuit.skilio.server.infra.basic.entity.UserOn;
import com.hnuit.skilio.server.infra.basic.mapper.ChatMessageMapper;
import com.hnuit.skilio.server.infra.basic.service.IChatMessageService;
import com.hnuit.skilio.server.infra.basic.service.IChatSessionsService;
import com.hnuit.skilio.server.infra.basic.service.IUserOnService;
import com.hnuit.skilio.server.web.user.service.WebSocketMessageProcessingService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;
import java.time.LocalDateTime;
import java.util.Date;

@Service("userWebSocketMessageProcessingService")
@Slf4j
public class WebSocketMessageProcessingServiceImpl implements WebSocketMessageProcessingService {

    @Resource
    private IChatMessageService chatMessageService;

    @Resource
    private IChatSessionsService chatSessionsService;

    @Resource
    private IUserOnService userOnService;

    @Autowired
    private ChatMessageMapper chatMessageMapper; // MyBatis Mapper 或 JPA Repository

    @Override
    public void createChatSession(String userId, String toUserId, String message) {
        // 实现创建聊天会话的逻辑
    }

    @Override
    public void online(String userId) {
        UserOn userOn = UserOn.builder()
                .userId(Long.valueOf(userId))
                .status(1)
                .lastTime(LocalDateTime.now()).build();
        userOnService.saveOrUpdate(userOn, new QueryWrapper<UserOn>().eq("user_id", userId));
        log.info("Web用户:{}上线", userId);
    }

    @Override
    public void offline(String userId) {
        UserOn userOn = UserOn.builder()
                .userId(Long.valueOf(userId))
                .status(0)
                .lastTime(LocalDateTime.now()).build();
        userOnService.update(userOn, new QueryWrapper<UserOn>().eq("user_id", userId));
        log.info("Web用户:{}下线", userId);
    }

        /**
         * 处理WebSocket消息的核心方法
         */
        public String handleMessage(String userId, String message) {
            // 实现消息处理逻辑，例如：
            // 1. 解析消息内容
            // 2. 执行业务操作
            // 3. 返回响应内容
            return "{\"status\":\"processed\"}";
    }


    /**
     * 保存消息到 chat_message 表
     */
    public void saveChatMessage(Long userId, Long toUserId, String content, Long sessionId) {
        ChatMessage message = new ChatMessage()
                .setSessionId(sessionId)
                .setUserId(userId)
                .setToUserId(toUserId)
                .setMessage(content)
                .setCreateTime(LocalDateTime.now());

        chatMessageMapper.insert(message); // 数据库插入操作
    }
} 
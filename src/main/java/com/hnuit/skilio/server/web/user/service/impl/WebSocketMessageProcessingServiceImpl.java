package com.hnuit.skilio.server.web.user.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.hnuit.skilio.server.infra.basic.entity.UserOn;
import com.hnuit.skilio.server.infra.basic.service.IChatMessageService;
import com.hnuit.skilio.server.infra.basic.service.IChatSessionsService;
import com.hnuit.skilio.server.infra.basic.service.IUserOnService;
import com.hnuit.skilio.server.web.user.service.WebSocketMessageProcessingService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;
import java.time.LocalDateTime;

@Service("userWebSocketMessageProcessingService")
@Slf4j
public class WebSocketMessageProcessingServiceImpl implements WebSocketMessageProcessingService {

    @Resource
    private IChatMessageService chatMessageService;

    @Resource
    private IChatSessionsService chatSessionsService;

    @Resource
    private IUserOnService userOnService;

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
} 
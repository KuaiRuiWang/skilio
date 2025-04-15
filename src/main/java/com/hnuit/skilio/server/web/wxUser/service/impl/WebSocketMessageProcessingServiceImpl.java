package com.hnuit.skilio.server.web.wxUser.service.impl;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONObject;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.hnuit.skilio.server.infra.basic.entity.ChatMessage;
import com.hnuit.skilio.server.infra.basic.entity.ChatSessions;
import com.hnuit.skilio.server.infra.basic.entity.UserOn;
import com.hnuit.skilio.server.infra.basic.service.IChatMessageService;
import com.hnuit.skilio.server.infra.basic.service.IChatSessionsService;
import com.hnuit.skilio.server.infra.basic.service.IUserOnService;
import com.hnuit.skilio.server.web.wxUser.service.WebSocketMessageProcessingService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.annotation.Resource;
import java.time.LocalDateTime;
@Service
@Slf4j
public class WebSocketMessageProcessingServiceImpl implements WebSocketMessageProcessingService {


    @Resource
    private IChatMessageService chatMessageService;

    @Resource
    private IChatSessionsService chatSessionsService;

    @Resource
    private IUserOnService userOnService;

    /**
     *
     * 接收方未上线消息转存到数据库
     */
//    @Transactional
//    public Boolean messageTransferToDatabase(String userId,String toUserId, String message){
//        log.info("用户:{}未上线，消息{}转存到数据库等待消费",toUserId,message);
//        JSONObject messageJSON = JSON.parseObject(message);
//        String chatId = messageJSON.getString("chatId");
//        String chatMessage = messageJSON.getString("chatMessage");
//        ChatMessage chatMessageEntity = ChatMessage.builder()
//                .sessionId(Long.valueOf(chatId))
//                .userId(Long.valueOf(userId))
//                .toUserId(Long.valueOf(toUserId))
//                .message(chatMessage)
//                .createTime(LocalDateTime.now())
//                .build();
//        Boolean save = chatMessageService.save(chatMessageEntity);
//        ChatSessions chatSessionsServiceOne = chatSessionsService.getOne(
//                new QueryWrapper<ChatSessions>()
//                        .eq("id", chatId));
//        Integer newUnreadCount =chatSessionsServiceOne.getUnreadCount()+1;
//        chatSessionsServiceOne.setUnreadCount(newUnreadCount);
//        chatSessionsServiceOne.setUpdateTime(LocalDateTime.now());
//        chatSessionsServiceOne.setLastMessage(chatMessage);
//        chatSessionsService.updateById(chatSessionsServiceOne);
//        return save;
//    }

    @Override
    public void createChatSession(String userId, String toUserId, String message) {

    }

    @Override
    public void online(String userId) {
        UserOn userOn = UserOn.builder()
                .userId(Long.valueOf(userId))
                .status(1)
                .lastTime(LocalDateTime.now()).build();
        userOnService.saveOrUpdate(userOn,new QueryWrapper<UserOn>().eq("user_id",userId));
        log.info("用户:{}上线",userId);
    }

    @Override
    public void offline(String userId) {
        UserOn userOn = UserOn.builder()
                .userId(Long.valueOf(userId))
                .status(0)
                .lastTime(LocalDateTime.now()).build();
        userOnService.update(userOn,new QueryWrapper<UserOn>().eq("user_id",userId));
        log.info("用户:{}下线",userId);
    }
}

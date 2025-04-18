package com.hnuit.skilio.server.web.wxUser.listener;

import com.alibaba.fastjson2.JSONObject;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.hnuit.skilio.server.infra.basic.entity.ChatSessions;
import com.hnuit.skilio.server.infra.basic.service.IChatSessionsService;
import com.hnuit.skilio.server.web.wxUser.websocket.WebSocketServer;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

import javax.annotation.Resource;
import java.util.HashMap;
import java.util.Map;

@Component
public class VideoListener {

    @Resource
    private WebSocketServer webSocketServer;

    @Resource
    private IChatSessionsService chatSessionsService;

    @RabbitListener(queues = "skilio.video.queue")
    public void listenVideoQueueMessage(String msg) {
        System.out.println("-------------收到skilio.video.queue队列的消息:"+msg);
        JSONObject jsonObject = JSONObject.parseObject(msg);
        String type = jsonObject.getString("type");
        if(type.equals("meetingCode")){
            String meetingCode = jsonObject.getString("code");
            String orderId = jsonObject.getString("orderId");
            ChatSessions chatSessions = chatSessionsService
                    .getOne(new QueryWrapper<ChatSessions>()
                    .eq("orders_id", orderId));
            if(chatSessions == null)return;
            Long sessionsId = chatSessions.getId();
            Map<String, String> map = new HashMap<>();
            map.put("type", "meetingCode");
            map.put("meetingCode", meetingCode);
            map.put("sessionsId", sessionsId.toString());
            webSocketServer.sendOneMessage(
                    chatSessions.getUserBuyId().toString(),
                    JSONObject.toJSONString(map));
            webSocketServer.sendOneMessage(
                    chatSessions.getUserSellId().toString(),
                    JSONObject.toJSONString(map));
        }
    }

}

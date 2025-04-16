package com.hnuit.skilio.server.web.wxUser.listener;

import com.alibaba.fastjson2.JSONObject;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Component
public class VideoListener {

    @RabbitListener(queues = "skilio.video.queue")
    public void listenVideoQueueMessage(String msg) {
        System.out.println("收到skilio.video.queue队列的消息:"+msg);
        JSONObject jsonObject = JSONObject.parseObject(msg);
        String type = jsonObject.getString("type");
        if(type.equals("meetingCode")){

        }
    }

}

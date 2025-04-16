package com.winter.utils;

import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

/**
 * RabbitMQ工具类，用于消息队列操作
 */
@Component
public class MqUtil {
    
    private static RabbitTemplate rabbitTemplate;
    
    @Autowired
    public void setRabbitTemplate(RabbitTemplate rabbitTemplate) {
        MqUtil.rabbitTemplate = rabbitTemplate;
    }
    
    /**
     * 发送消息到指定队列
     * 
     * @param queueName 队列名称
     * @param message 消息内容
     */
    public static void sendMessage(String queueName, Object message) {
        rabbitTemplate.convertAndSend(queueName, message);
    }
    
    /**
     * 发送消息到skilio.video队列
     * 
     * @param message 消息内容
     */
    public static void sendToSkilioVideo(Object message) {
        sendMessage("skilio.video.queue", message);
    }
    
    /**
     * 发送延迟消息
     * 
     * @param exchange 交换机名称
     * @param routingKey 路由键
     * @param message 消息内容
     * @param delayMillis 延迟时间(毫秒)
     */
    public static void sendDelayMessage(String exchange, String routingKey, Object message, long delayMillis) {
        rabbitTemplate.convertAndSend(exchange, routingKey, message, msg -> {
            msg.getMessageProperties().setDelay((int) delayMillis);
            return msg;
        });
    }
}

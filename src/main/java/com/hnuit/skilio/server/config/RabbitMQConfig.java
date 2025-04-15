package com.hnuit.skilio.server.config;


import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.core.Queue;
import org.springframework.amqp.core.TopicExchange;
import org.springframework.amqp.rabbit.connection.ConnectionFactory;
import org.springframework.amqp.rabbit.core.RabbitAdmin;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
@Slf4j
public class RabbitMQConfig {

    @Bean
    public RabbitAdmin rabbitAdmin(ConnectionFactory connectionFactory) {
        return new RabbitAdmin(connectionFactory);
    }


    @Bean
    public TopicExchange userTopicExchange() {
        log.info("创建用户消息交换机");
        return new TopicExchange("user.topic.exchange");
    }

    @Bean
    public Queue userSharedQueue() {
        log.info("创建用户消息队列");
        return new Queue("user.shared.queue");
    }
}

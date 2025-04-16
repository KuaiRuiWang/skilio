package com.winter.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.amqp.core.Queue;

@Configuration
public class MqConfig {

    @Bean
    public Queue skilioVideoQueue() {
        return new Queue("skilio.video.queue");
    }
}

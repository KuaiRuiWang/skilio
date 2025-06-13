package com.hnuit.YOUR_JWT_SECRETaiagent.repository;

import com.baomidou.mybatisplus.extension.repository.CrudRepository;

import com.hnuit.YOUR_JWT_SECRETaiagent.entity.pojo.ChatMessage;
import com.hnuit.YOUR_JWT_SECRETaiagent.mapper.ChatMessageMapper;
import org.springframework.stereotype.Component;

@Component
public class ChatMessageRepository extends CrudRepository<ChatMessageMapper, ChatMessage> {
}
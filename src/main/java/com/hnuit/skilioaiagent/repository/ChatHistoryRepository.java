package com.hnuit.YOUR_JWT_SECRETaiagent.repository;

import com.baomidou.mybatisplus.extension.repository.CrudRepository;
import com.hnuit.YOUR_JWT_SECRETaiagent.entity.pojo.ChatHistory;
import com.hnuit.YOUR_JWT_SECRETaiagent.mapper.ChatHistoryMapper;
import org.springframework.stereotype.Component;

@Component
public class ChatHistoryRepository extends CrudRepository<ChatHistoryMapper, ChatHistory> {

}
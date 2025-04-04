package com.hnuit.skilio.server.infra.basic.service.impl;

import com.hnuit.skilio.server.infra.basic.entity.ChatSessions;
import com.hnuit.skilio.server.infra.basic.mapper.ChatSessionsMapper;
import com.hnuit.skilio.server.infra.basic.service.IChatSessionsService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.springframework.stereotype.Service;

/**
 * <p>
 * 聊天会话主表 服务实现类
 * </p>
 *
 * @author author
 * @since 2025-04-04
 */
@Service
public class ChatSessionsServiceImpl extends ServiceImpl<ChatSessionsMapper, ChatSessions> implements IChatSessionsService {

}

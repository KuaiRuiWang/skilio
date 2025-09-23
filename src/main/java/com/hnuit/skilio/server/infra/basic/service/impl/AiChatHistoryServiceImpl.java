package com.hnuit.skilio.server.infra.basic.service.impl;


import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hnuit.skilio.server.infra.basic.entity.AiChatHistory;
import com.hnuit.skilio.server.infra.basic.mapper.AiChatHistoryMapper;
import com.hnuit.skilio.server.infra.basic.service.IAiChatHistoryService;
import org.springframework.stereotype.Service;

/**
 * <p>
 * 用户AI对话记录表 服务实现类
 * </p>
 *
 * @author wkr
 * @since 2025-09-23
 */
@Service
public class AiChatHistoryServiceImpl extends ServiceImpl<AiChatHistoryMapper, AiChatHistory> implements IAiChatHistoryService {

}

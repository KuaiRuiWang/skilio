package com.hnuit.skilio.server.web.wxUser.service;

import com.hnuit.skilio.server.web.wxUser.pojo.dto.ChatRequestDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.AiChatHistoryVO;
import reactor.core.publisher.Flux;

import java.text.ParseException;
import java.util.List;

public interface AiChatDomainService {
    List<AiChatHistoryVO> getAiChatHistory();

    Boolean clearAiChatHistory(String conversationId);

    AiChatHistoryVO addAiChatHistory();

    Flux<String> doChatByFlux(ChatRequestDTO chatRequestDTO);
}

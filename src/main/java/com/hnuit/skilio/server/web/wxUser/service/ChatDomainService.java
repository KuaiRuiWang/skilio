package com.hnuit.skilio.server.web.wxUser.service;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.CreateSessionsDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.ChatLastMessageVO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.UnreadChatVO;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

public interface ChatDomainService {



    List<ChatLastMessageVO> getChatSessionsList();

    void sendOneMessage(Long toUserId, String message);


    List<UnreadChatVO> getUnreadChatRecords(String sessionId);


    void markAsRead(String sessionId);

    void createSessions(CreateSessionsDTO createSessionsDTO);

    void cancelReservation(String sessionId);
}

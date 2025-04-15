package com.hnuit.skilio.server.web.wxUser.service;

public interface WebSocketMessageProcessingService {

    //Boolean messageTransferToDatabase(String userId,String toUserId, String message);

    void createChatSession(String userId, String toUserId, String message);

    void online(String userId);

    void offline(String userId);
}

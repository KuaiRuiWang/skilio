package com.hnuit.skilio.server.web.user.service;

public interface WebSocketMessageProcessingService {

    void createChatSession(String userId, String toUserId, String message);

    void online(String userId);

    void offline(String userId);
} 
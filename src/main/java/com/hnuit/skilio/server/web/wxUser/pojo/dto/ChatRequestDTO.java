package com.hnuit.skilio.server.web.wxUser.pojo.dto;

import lombok.Data;

@Data
public class ChatRequestDTO {
    private String message;
    private String chatId;
}

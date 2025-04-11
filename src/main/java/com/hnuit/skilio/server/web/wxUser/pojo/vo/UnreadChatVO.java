package com.hnuit.skilio.server.web.wxUser.pojo.vo;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class UnreadChatVO {
    private String message;
    private LocalDateTime createTime;
}

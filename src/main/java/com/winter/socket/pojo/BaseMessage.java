package com.winter.socket.pojo;

import lombok.Data;
import lombok.experimental.Accessors;

@Data
@Accessors(chain = true)
public class BaseMessage {
    protected String targetId;
    protected String fromId;
    protected String meetingId;
    protected String message;
    // 票据，用来校验数据合法性
    protected String ticket;
}

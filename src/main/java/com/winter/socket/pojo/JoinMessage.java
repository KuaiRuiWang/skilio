package com.winter.socket.pojo;

import lombok.Data;
import lombok.experimental.Accessors;

@Data
@Accessors(chain = true)
public class JoinMessage extends BaseMessage {
    // 申请人信息
    private String name;
    private String avatar;
    private String token;
    private String ticket;
}

package com.winter.socket.pojo;

import lombok.Data;
import lombok.experimental.Accessors;

/**
 * 下发确认信息给会议发起人
 */
@Data
@Accessors(chain = true)
public class JoinConfirmMessage extends BaseMessage{
    private String fromName;
    private String fromAvatar;
}

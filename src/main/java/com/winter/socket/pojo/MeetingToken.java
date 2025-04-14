package com.winter.socket.pojo;

import lombok.Data;
import lombok.experimental.Accessors;

@Data
@Accessors(chain = true)
public class MeetingToken {
    private String meetingId;
    private String meetingTile;
    private Long meetingAdminId;
    private Long userId;
}

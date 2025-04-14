package com.winter.meeting.pojo;

import lombok.Data;
import lombok.experimental.Accessors;

@Data
@Accessors(chain = true)
public class MeetingCreateVO {
    private String meetingId;
    private String ticket;
}

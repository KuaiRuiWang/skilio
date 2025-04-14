package com.winter.meeting.pojo;

import lombok.Data;
import lombok.experimental.Accessors;

import javax.validation.constraints.NotEmpty;

@Data
@Accessors(chain = true)
public class MeetingJoinForm {
    @NotEmpty(message = "会议ID不能为空")
    private String meetingId;
    private String password;
}

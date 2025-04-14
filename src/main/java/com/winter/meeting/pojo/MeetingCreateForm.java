package com.winter.meeting.pojo;

import lombok.Data;
import lombok.experimental.Accessors;

import javax.validation.constraints.NotEmpty;
import javax.validation.constraints.Size;

@Data
@Accessors(chain = true)
public class MeetingCreateForm {
//    @NotEmpty(message = "会议名称不能为空")
//    @Size(min = 1, max = 20, message = "会议名称1-20字符")
    private String title;
    private String password;
}

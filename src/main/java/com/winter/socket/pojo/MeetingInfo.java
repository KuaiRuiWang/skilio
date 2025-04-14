package com.winter.socket.pojo;

import lombok.Data;
import lombok.experimental.Accessors;

import java.util.ArrayList;
import java.util.List;

@Data
@Accessors(chain = true)
public class MeetingInfo {
    // 会议ID
    private String code;
    private String title;
    // 会议密码
    private String password;
    // 创建人
    private Long adminId;
    // 创建人的链接
    private String adminUuid;
    // 成员列表
    private List<MeetingMember> memberList = new ArrayList<>();
}

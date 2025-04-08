package com.hnuit.skilio.server.web.wxUser.pojo.vo;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ChatLastMessageVO {
    private Long id;
    private Long toUserId;
    private String toUserName;
    private String toUserAvatarUrl;
    private Long courseId;
    private String courseName;
    private String lastMessage;
    private Integer unReadCount;
    private LocalDateTime updateTime;
}

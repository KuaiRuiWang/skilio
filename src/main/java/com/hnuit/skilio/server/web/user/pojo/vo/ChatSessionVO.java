package com.hnuit.skilio.server.web.user.pojo.vo;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * 聊天会话VO
 * 用于返回聊天会话信息
 */
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ChatSessionVO {
  /**
   * 会话ID
   */
  private Long id;

  /**
   * 目标用户ID
   */
  private String targetId;

  /**
   * 目标用户名称
   */
  private String targetName;

  /**
   * 目标用户头像URL
   */
  private String targetAvatar;

  /**
   * 最后一条消息
   */
  private String lastMessage;

  /**3333
   * 未读消息数
   */
  private Integer unreadCount;

  /**
   * 最后更新时间
   */
  private LocalDateTime updateTime;

  /**
   * 格式化的时间（如"10:30"、"昨天"等）
   */
  private String time;
}
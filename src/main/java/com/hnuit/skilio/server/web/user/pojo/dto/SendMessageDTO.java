package com.hnuit.skilio.server.web.user.pojo.dto;

import lombok.Data;

/**
 * 发送消息DTO
 * 用于发送聊天消息
 */
@Data
public class SendMessageDTO {
  /**
   * 消息类型
   */
  private String type;

  /**
   * 发送者用户ID
   */
  private String fromUserId;

  /**
   * 接收者用户ID
   */
  private String toUserId;

  /**
   * 消息内容
   */
  private String content;

  /**
   * 发送时间戳
   */
  private Long time;
}
package com.hnuit.skilio.server.web.user.pojo.dto;

import lombok.Data;

/**
 * 聊天会话DTO
 * 用于创建或获取两个用户之间的聊天会话
 */
@Data
public class ChatSessionDTO {
  /**
   * 当前用户ID
   */
  private String userId;

  /**
   * 目标用户ID
   */
  private String targetId;
}
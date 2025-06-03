package com.hnuit.skilio.server.web.user.pojo.vo;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * 聊天历史记录VO
 * 用于返回聊天历史记录
 */
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ChatHistoryVO {
  /**
   * 消息ID
   */
  private Long id;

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
   * 消息创建时间
   */
  private LocalDateTime createTime;

  /**
   * 是否已读
   */
  private Boolean isRead;
}
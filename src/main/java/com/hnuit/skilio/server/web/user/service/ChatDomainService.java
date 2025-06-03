package com.hnuit.skilio.server.web.user.service;

import com.hnuit.skilio.server.web.user.pojo.dto.SendMessageDTO;
import com.hnuit.skilio.server.web.user.pojo.vo.ChatSessionVO;

import java.util.List;
import java.util.Map;

/**
 * 聊天领域服务接口
 * 定义聊天相关的业务方法
 */
public interface ChatDomainService {

  /**
   * 获取用户的聊天会话列表
   * 
   * @param userId 用户ID
   * @return 聊天会话列表
   */
  List<ChatSessionVO> getChatSessions(String userId);

  /**
   * 获取两个用户之间的聊天历史记录
   * 
   * @param userId   当前用户ID
   * @param targetId 目标用户ID
   * @param page     页码
   * @param size     每页记录数
   * @return 聊天历史记录和分页信息
   */
  Map<String, Object> getChatHistory(String userId, String targetId, Integer page, Integer size);

  /**
   * 发送聊天消息
   * 
   * @param messageDTO 消息DTO
   */
  void sendMessage(SendMessageDTO messageDTO);

  /**
   * 标记消息为已读
   * 
   * @param userId   当前用户ID
   * @param targetId 目标用户ID
   */
  void markMessagesAsRead(String userId, String targetId);

  /**
   * 创建或获取聊天会话
   * 
   * @param userId   当前用户ID
   * @param targetId 目标用户ID
   * @return 聊天会话
   */
  ChatSessionVO createOrGetChatSession(String userId, String targetId);
}
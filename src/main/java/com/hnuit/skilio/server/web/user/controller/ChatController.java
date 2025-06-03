package com.hnuit.skilio.server.web.user.controller;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.user.pojo.dto.ChatSessionDTO;
import com.hnuit.skilio.server.web.user.pojo.dto.SendMessageDTO;
import com.hnuit.skilio.server.web.user.pojo.vo.ChatHistoryVO;
import com.hnuit.skilio.server.web.user.pojo.vo.ChatSessionVO;
import com.hnuit.skilio.server.web.user.service.ChatDomainService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import java.util.List;
import java.util.Map;

@RestController("userChatController")
@RequestMapping("/api/chat")
@Tag(name = "聊天系统", description = "Web端聊天系统相关接口")
public class ChatController {

  @Resource(name = "userChatDomainService")
  private ChatDomainService chatDomainService;

  @GetMapping("/sessions")
  @Operation(summary = "获取聊天会话列表", description = "获取当前用户的所有聊天会话列表")
  public Result<List<ChatSessionVO>> getChatSessions(@RequestParam("userId") String userId) {
    List<ChatSessionVO> sessions = chatDomainService.getChatSessions(userId);
    return Result.success(sessions);
  }

  @GetMapping("/history")
  @Operation(summary = "获取聊天历史记录", description = "获取指定用户间的聊天历史记录")
  public Result<Map<String, Object>> getChatHistory(
      @RequestParam("userId") String userId,
      @RequestParam("targetId") String targetId,
      @RequestParam(value = "page", defaultValue = "1") Integer page,
      @RequestParam(value = "size", defaultValue = "20") Integer size) {
    Map<String, Object> history = chatDomainService.getChatHistory(userId, targetId, page, size);
    return Result.success(history);
  }

  @PostMapping("/send")
  @Operation(summary = "发送聊天消息", description = "发送聊天消息到指定用户")
  public Result<Void> sendMessage(@RequestBody SendMessageDTO messageDTO) {
    chatDomainService.sendMessage(messageDTO);
    return Result.success();
  }

  @PostMapping("/read")
  @Operation(summary = "标记消息为已读", description = "标记指定用户发来的消息为已读")
  public Result<Void> markMessagesAsRead(@RequestBody Map<String, String> params) {
    String userId = params.get("userId");
    String targetId = params.get("targetId");
    chatDomainService.markMessagesAsRead(userId, targetId);
    return Result.success();
  }

  @PostMapping("/session")
  @Operation(summary = "创建或获取聊天会话", description = "创建或获取两个用户之间的聊天会话")
  public Result<ChatSessionVO> createOrGetChatSession(@RequestBody ChatSessionDTO sessionDTO) {
    ChatSessionVO session = chatDomainService.createOrGetChatSession(sessionDTO.getUserId(), sessionDTO.getTargetId());
    return Result.success(session);
  }
}
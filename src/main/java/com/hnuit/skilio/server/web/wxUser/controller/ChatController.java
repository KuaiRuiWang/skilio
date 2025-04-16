package com.hnuit.skilio.server.web.wxUser.controller;


import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.CreateSessionsDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.ChatLastMessageVO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.UnreadChatVO;
import com.hnuit.skilio.server.web.wxUser.service.ChatDomainService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import java.util.List;

@RestController
@RequestMapping("/wxUser/chat")
@Tag(name = "聊天系统", description = "微信用户聊天系统相关接口")
public class ChatController{

    @Resource
    private ChatDomainService chatDomainService;


    @GetMapping("/getChatList")
    @Operation(summary = "获取聊天列表", description = "获取聊天列表")
    public Result<List<ChatLastMessageVO>> getChatSessionsList() {
        List<ChatLastMessageVO> chatSessionsList = chatDomainService.getChatSessionsList();
        return Result.success(chatSessionsList);
    }

    @PostMapping("/sendMessage")
    @Operation(summary = "发送消息", description = "发送消息")
    public Result<String> sendMessage(Long userId, String message) {
        chatDomainService.sendOneMessage(userId, message);
        return Result.success();
    }

    @GetMapping("/getUnreadChatRecords/{sessionId}")
    @Operation(summary = "获取未读聊天记录", description = "获取未读聊天记录")
    public Result<List<UnreadChatVO>> getUnreadChatRecords(@PathVariable("sessionId") String sessionId){
        List<UnreadChatVO> unreadChatVOS=chatDomainService.getUnreadChatRecords(sessionId);
        return Result.success(unreadChatVOS);
    }

    @GetMapping("/markAsRead/{sessionId}")
    @Operation(summary = "标记为已读", description = "标记为已读")
    public Result<String> markAsRead(@PathVariable("sessionId") String sessionId){
        chatDomainService.markAsRead(sessionId);
        return Result.success();
    }


    @PostMapping("/createSessions")
    @Operation(summary = "创建聊天会话", description = "创建聊天会话")
    public Result<String> createSessions(@RequestBody CreateSessionsDTO createSessionsDTO) {
        chatDomainService.createSessions(createSessionsDTO);
        return Result.success();
    }

    @DeleteMapping("/cancelReservation/{sessionId}")
    @Operation(summary = "取消预约", description = "取消预约")
    public Result<String> cancelReservation(@PathVariable("sessionId") String sessionId) {
        chatDomainService.cancelReservation(sessionId);
        return Result.success("取消成功");
    }

}

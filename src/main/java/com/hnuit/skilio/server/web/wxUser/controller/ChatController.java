package com.hnuit.skilio.server.web.wxUser.controller;


import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.ChatLastMessageVO;
import com.hnuit.skilio.server.web.wxUser.service.ChatDomainService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.annotation.Resource;
import java.util.List;

@RestController
@RequestMapping("/wxUser/chat")
@Tag(name = "聊天系统", description = "微信用户聊天系统相关接口")
public class ChatController{

    @Resource
    private ChatDomainService chatDomainService;

    @GetMapping("getChatList")
    @Operation(summary = "获取聊天列表", description = "获取聊天列表")
    public Result<List<ChatLastMessageVO>> getChatSessionsList() {
        List<ChatLastMessageVO> chatSessionsList = chatDomainService.getChatSessionsList();
        return Result.success(chatSessionsList);
    }

}

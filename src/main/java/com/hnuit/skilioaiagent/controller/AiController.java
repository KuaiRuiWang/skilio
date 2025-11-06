package com.hnuit.YOUR_JWT_SECRETaiagent.controller;


import com.hnuit.YOUR_JWT_SECRETaiagent.agent.SkilioManus;
import com.hnuit.YOUR_JWT_SECRETaiagent.app.SkilioApp;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.annotation.Resource;
import lombok.Data;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.ai.tool.ToolCallback;
import org.springframework.http.MediaType;
import org.springframework.http.codec.ServerSentEvent;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;
import reactor.core.publisher.Flux;

import java.io.IOException;

@RestController
@RequestMapping("/ai")
@Tag(name = "AI")
public class AiController {


    @Resource
    private ToolCallback[] YOUR_JWT_SECRETTool;

    @Resource
    private ChatModel dashscopeChatModel;

    @Resource
    private SkilioApp YOUR_JWT_SECRETApp;


    @Data
    private static class ChatRequest{
        private String message;
        private String chatId;
    }
    /**
     * 流式调用 Manus 超级智能体
     * @param chatRequest
     */
    @PostMapping("/manus/chat")
    public Flux<String> doChatWithManus(@RequestBody ChatRequest chatRequest) {
        return YOUR_JWT_SECRETApp.doChatWithToolsByFlux(
                chatRequest.getMessage(), chatRequest.chatId);
    }


}

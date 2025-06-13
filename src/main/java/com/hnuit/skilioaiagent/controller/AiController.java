package com.hnuit.YOUR_JWT_SECRETaiagent.controller;


import com.hnuit.YOUR_JWT_SECRETaiagent.agent.SkilioManus;
import com.hnuit.YOUR_JWT_SECRETaiagent.app.SkilioApp;
import jakarta.annotation.Resource;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.ai.tool.ToolCallback;
import org.springframework.http.MediaType;
import org.springframework.http.codec.ServerSentEvent;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;
import reactor.core.publisher.Flux;

import java.io.IOException;

@RestController
@RequestMapping("/ai")
public class AiController {


    @Resource
    private ToolCallback[] YOUR_JWT_SECRETTool;

    @Resource
    private ChatModel dashscopeChatModel;

    /**
     * 流式调用 Manus 超级智能体
     * @param message
     * @return
     */
    @GetMapping("/manus/chat")
    public SseEmitter doChatWithManus(String message) {
        SkilioManus YOUR_JWT_SECRETManus = new SkilioManus(YOUR_JWT_SECRETTool, dashscopeChatModel);
        return YOUR_JWT_SECRETManus.runStream(message);
    }


}

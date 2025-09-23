package com.hnuit.skilio.server.web.wxUser.controller;


import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.ChatRequestDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.AiChatHistoryVO;
import com.hnuit.skilio.server.web.wxUser.service.AiChatDomainService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;

import java.text.ParseException;
import java.util.List;

@Slf4j
@RestController("wxAIChatControllerController")
@RequestMapping("/wxUser/AiChat")
@Tag(name = "AI服务", description = "AI服务相关接口")
@AllArgsConstructor
public class AiChatController {

    private final AiChatDomainService aiChatDomainService;

    @GetMapping("/history")
    public Result<List<AiChatHistoryVO>> getAiChatHistory() {
        return Result.success(aiChatDomainService.getAiChatHistory());
    }

    @GetMapping("/history/clear/{conversationId}")
    public Result<Boolean> clearAiChatHistory(@PathVariable("conversationId") String conversationId) {
        if(aiChatDomainService.clearAiChatHistory(conversationId)){
            return Result.success(true);
        }else return Result.error("清除失败");
    }

    @GetMapping("/history/add")
    public Result<AiChatHistoryVO> addAiChatHistory(){
        return Result.success(aiChatDomainService.addAiChatHistory());
    }

    @PostMapping("/chat")
    public Flux<String> doChatWithManus(@RequestBody ChatRequestDTO chatRequestDTO) {
        return aiChatDomainService.doChatByFlux(chatRequestDTO);
    }


}

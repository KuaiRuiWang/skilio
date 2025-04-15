package com.hnuit.skilio.server.web.common.controller;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.common.utils.TongYiAIChatUtil;
import com.hnuit.skilio.server.web.common.service.AIService;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.AIRequestDTO;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.annotation.Resource;
import java.io.IOException;

@Slf4j
@Tag(name = "AI接口",description = "AI接口")
@RestController
@RequestMapping("/ai")
public class AIController {
    @Resource
    private AIService aiService;

    @PostMapping("/getMessage")
    public Result<String> getMessage(@RequestBody AIRequestDTO aiRequestDTO) throws TongYiAIChatUtil.AIResponseException, IOException {
        // 检查请求参数，确保兼容前端不同参数名
        // 日志记录接收到的参数
        log.info("收到AI请求：{}", aiRequestDTO);
        
        // 设置默认模型参数如果没有指定的话
        if (aiRequestDTO.getModel() == null || aiRequestDTO.getModel().isEmpty()) {
            aiRequestDTO.setModel("qwen-turbo"); // 默认使用qwen-turbo模型
        }
        
        // 调用AI服务获取响应
        return Result.success(aiService.getMessage(aiRequestDTO));
    }
}

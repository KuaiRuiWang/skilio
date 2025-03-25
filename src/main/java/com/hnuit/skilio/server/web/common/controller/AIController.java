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
        return Result.success(aiService.getMessage(aiRequestDTO));
    }
}

package com.hnuit.skilio.server.web.common.service.impl;

import com.hnuit.skilio.common.utils.TongYiAIChatUtil;
import com.hnuit.skilio.server.web.common.service.AIService;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.AIRequestDTO;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.IOException;

@Service
public class AIServiceImpl implements AIService {

    @Value("${skilio.tong-yi.key}")
    private String apiKey;

    private String defaultSystemPrompt="你是skilio学习助手痰液，你可以提供专业的学习技能上的答疑";
    @Override
    public String getMessage(AIRequestDTO aiRequestDTO) throws TongYiAIChatUtil.AIResponseException, IOException {
        String message= TongYiAIChatUtil.chat(
                apiKey,
                aiRequestDTO.getModel(),
                defaultSystemPrompt,
                aiRequestDTO.getUserInput()
        );
        return message;
    }
}

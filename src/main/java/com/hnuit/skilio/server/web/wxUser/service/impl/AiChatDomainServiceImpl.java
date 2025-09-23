package com.hnuit.skilio.server.web.wxUser.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.hnuit.skilio.common.constant.JwtClaimsConstant;
import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.common.exception.base.BaseException;
import com.hnuit.skilio.common.properties.JwtProperties;
import com.hnuit.skilio.common.utils.JwtUtil;
import com.hnuit.skilio.common.utils.uuid.UUID;
import com.hnuit.skilio.server.checker.AiServiceHealthChecker;
import com.hnuit.skilio.server.infra.basic.entity.AiChatHistory;
import com.hnuit.skilio.server.infra.basic.service.IAiChatHistoryService;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.ChatRequestDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.AiChatHistoryVO;
import com.hnuit.skilio.server.web.wxUser.service.AiChatDomainService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Flux;
import javax.annotation.PostConstruct;
import javax.annotation.Resource;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service("wxAiChatDomainServiceImpl")
@Slf4j
public class AiChatDomainServiceImpl implements AiChatDomainService {

    private WebClient webClient;
    @Value("${skilio.service.ai.url}")
    private String aiServiceUrl;

    // ✅ Spring 会先调用构造方法，然后注入字段，最后调用 @PostConstruct 方法
    @PostConstruct
    public void init() {
        log.info("【AI服务】初始化, AI服务地址：{}", aiServiceUrl);
        if (aiServiceUrl == null || aiServiceUrl.isBlank()) {
            log.warn("【AI服务】配置项 skilio.service.ai.url 未配置或为空，将可能导致 WebClient 构建失败");
        }
        this.webClient = WebClient.builder()
                .baseUrl("http://"+aiServiceUrl) // 此时 aiServiceUrl 已经注入，不是 null
                .build();
    }

    @Resource
    private IAiChatHistoryService aiChatHistoryService;
    @Override
    public List<AiChatHistoryVO> getAiChatHistory() {
        List<AiChatHistory> histories = aiChatHistoryService.list(
                new LambdaQueryWrapper<AiChatHistory>()
                        .eq(AiChatHistory::getUserId, BaseContext.getCurrentId()));
        return histories.stream().map(history ->
                    AiChatHistoryVO.builder()
                            .conversationId(history.getConversationId())
                            .lastContent(history.getLastContent())
                            .createTime(history.getCreateTime())
                            .build()).toList();
    }

    @Override
    public Boolean clearAiChatHistory(String conversationId) {
        AiChatHistory chatHistory = aiChatHistoryService.getOne(
                new LambdaQueryWrapper<AiChatHistory>()
                        .eq(AiChatHistory::getConversationId, conversationId)
                        .eq(AiChatHistory::getUserId, BaseContext.getCurrentId()));
        if (chatHistory != null) {
            return aiChatHistoryService.removeById(chatHistory.getId());
        }
        return false;
    }

    @Override
    public AiChatHistoryVO addAiChatHistory(){
        AiChatHistory history = AiChatHistory.builder()
                .conversationId(UUID.randomUUID().toString())
                .lastContent("")
                .userId(BaseContext.getCurrentId())
                .build();
        aiChatHistoryService.save(history);
        return AiChatHistoryVO.builder()
                .conversationId(history.getConversationId())
                .lastContent(history.getLastContent())
                .createTime(LocalDateTime.now())
                .build();
    }

    @Resource
    private AiServiceHealthChecker aiServiceHealthChecker;
    @Resource
    private JwtProperties jwtProperties;
    @Override
    public Flux<String> doChatByFlux(ChatRequestDTO chatRequestDTO) {
        if(!aiServiceHealthChecker.isAiServiceAvailable())throw new BaseException("AI服务异常，请稍后再试");
        Map<String, String> body = Map.of(
                "chatId", chatRequestDTO.getChatId(),
                "message", chatRequestDTO.getMessage()
        );
        HashMap<String, Object> claims = new HashMap<>();
        Long userId = BaseContext.getCurrentId();
        claims.put(JwtClaimsConstant.USER_ID, userId);
        String jwt = JwtUtil.createJWT(jwtProperties.getWxSecretKey(), jwtProperties.getWxTtl(), claims);
        return webClient.post()
                .uri("/ai/manus/chat")
                .header(jwtProperties.getWxTokenName(), jwt)
                .contentType(MediaType.APPLICATION_JSON)
                .accept(MediaType.TEXT_PLAIN, MediaType.TEXT_EVENT_STREAM)
                .bodyValue(body)
                .retrieve()
                .bodyToFlux(String.class); // ✅ 流式接收返回内容
    }
}

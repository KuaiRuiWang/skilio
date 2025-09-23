package com.hnuit.skilio.server.web.wxUser.controller;


import com.hnuit.skilio.server.web.wxUser.service.AiChatDomainService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Slf4j
@RestController("wxAIChatControllerController")
@RequestMapping("/wxUser/AiChat")
@Tag(name = "AI服务", description = "AI服务相关接口")
@AllArgsConstructor
public class AiChatController {

    private final AiChatDomainService aiChatDomainService;


}

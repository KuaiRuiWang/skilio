package com.hnuit.skilio.server.web.user.controller;

import com.hnuit.skilio.server.web.user.service.PayDomainService;
import io.swagger.annotations.Api;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.annotation.Resource;

@Slf4j
@Tag(name = "支付", description = "支付相关接口")
@Api(tags = "支付接口")
@RestController("userPayController")
@RequestMapping("/user/pay")

public class PayController {

    @Resource
    private PayDomainService payService;


    @PostMapping("/{courseId}")
    public String pay(@PathVariable Long courseId) {
        return payService.pay(courseId)? "支付成功" : "支付失败";
    }
}

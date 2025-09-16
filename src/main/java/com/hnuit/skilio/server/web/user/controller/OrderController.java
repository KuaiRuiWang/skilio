package com.hnuit.skilio.server.web.user.controller;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.user.service.OrderDomainService;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.OrderCreateDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.OrderVO;
import io.swagger.annotations.Api;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.annotation.Resource;
import javax.validation.Valid;

/**
 * 订单控制器
 */
@Api(tags = "排行榜接口")
@RestController("userOrderController")
@RequestMapping("/api/v1/order")
@RequiredArgsConstructor
@Validated
@Slf4j
public class OrderController {
    @Resource
    private OrderDomainService orderDomainService;


    @PostMapping
    @Operation(summary = "创建订单", description = "通过课程ID创建订单")
    public Result<OrderVO> createOrder() {
       return null;
    }


}

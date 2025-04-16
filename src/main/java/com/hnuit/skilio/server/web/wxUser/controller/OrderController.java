package com.hnuit.skilio.server.web.wxUser.controller;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.OrderCreateDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.OrderVO;
import com.hnuit.skilio.server.web.wxUser.service.OrderDomainService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

/**
 * <p>
 * 订单控制器
 * </p>
 *
 * @author author
 * @since 2025-04-07
 */
@RestController
@RequestMapping("/wxUser/orders")
@RequiredArgsConstructor
@Slf4j
@Tag(name = "订单管理接口", description = "用于客户端用户的订单管理")
public class OrderController {

    private final OrderDomainService orderDomainService;

    /**
     * 创建订单
     * @param orderCreateDTO 订单创建DTO
     * @return 订单信息
     */
    @PostMapping
    @Operation(summary = "创建订单", description = "通过课程ID创建订单")
    public Result<OrderVO> createOrder(@RequestBody @Valid OrderCreateDTO orderCreateDTO) {
        log.info("创建订单：{}", orderCreateDTO);
        OrderVO orderVO = orderDomainService.createOrder(orderCreateDTO);
        return Result.success(orderVO);
    }

    @GetMapping("/invite/{sessionsId}")
    @Operation(summary = "邀请客户进行授课", description = "邀请客户进行授课")
    public Result<Long> inviteCustomer(@PathVariable("sessionsId") Long sessionsId) {
        log.info("邀请客户进行授课：{}", sessionsId);
        Long result = orderDomainService.inviteCustomer(sessionsId);
        return Result.success(result);
    }

    @GetMapping("/acceptLectures/{sessionsId}")
    @Operation(summary = "接受授课", description = "接受授课")
    public Result<String> acceptLectures(@PathVariable("sessionsId") Long sessionsId) {
        log.info("接受授课");
        String result = orderDomainService.acceptLectures(sessionsId);
        return Result.success(result);
    }



    /**
     * 获取当前用户的所有订单
     * @return 订单列表
     */
    @GetMapping
    @Operation(summary = "获取当前用户的所有订单", description = "包括用户作为买方和卖方的订单")
    public Result<List<OrderVO>> getCurrentUserOrders() {
        List<OrderVO> orderVOList = orderDomainService.getCurrentUserOrders();
        return Result.success(orderVOList);
    }

    /**
     * 获取当前用户购买的订单
     * @return 订单列表
     */
    @GetMapping("/buy")
    @Operation(summary = "获取当前用户购买的订单", description = "用户作为买方的订单")
    public Result<List<OrderVO>> getCurrentUserBuyOrders() {
        List<OrderVO> orderVOList = orderDomainService.getCurrentUserBuyOrders();
        return Result.success(orderVOList);
    }

    /**
     * 获取当前用户售出的订单
     * @return 订单列表
     */
    @GetMapping("/sell")
    @Operation(summary = "获取当前用户售出的订单", description = "用户作为卖方的订单")
    public Result<List<OrderVO>> getCurrentUserSellOrders() {
        List<OrderVO> orderVOList = orderDomainService.getCurrentUserSellOrders();
        return Result.success(orderVOList);
    }

    /**
     * 根据订单ID获取订单详情
     * @param id 订单ID
     * @return 订单信息
     */
    @GetMapping("/{id}")
    @Operation(summary = "获取订单详情", description = "根据订单ID获取订单详情")
    public Result<OrderVO> getOrderById(@PathVariable Long id) {
        OrderVO orderVO = orderDomainService.getOrderById(id);
        return Result.success(orderVO);
    }
} 
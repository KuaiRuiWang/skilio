package com.hnuit.skilio.server.web.wxUser.service;

import com.hnuit.skilio.server.web.wxUser.pojo.dto.OrderCreateDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.OrderVO;

import java.util.List;

/**
 * <p>
 * 订单领域服务接口
 * </p>
 *
 * @author author
 * @since 2025-04-07
 */
public interface OrderDomainService {
    
    /**
     * 创建订单
     * @param orderCreateDTO 订单创建DTO
     * @return 订单VO
     */
    OrderVO createOrder(OrderCreateDTO orderCreateDTO);
    
    /**
     * 获取当前用户的订单列表
     * @return 订单列表
     */
    List<OrderVO> getCurrentUserOrders();
    
    /**
     * 获取当前用户购买的订单列表
     * @return 订单列表
     */
    List<OrderVO> getCurrentUserBuyOrders();
    
    /**
     * 获取当前用户售出的订单列表
     * @return 订单列表
     */
    List<OrderVO> getCurrentUserSellOrders();
    
    /**
     * 根据订单ID获取订单详情
     * @param orderId 订单ID
     * @return 订单VO
     */
    OrderVO getOrderById(Long orderId);

    String inviteCustomer(Long sessionsId);
} 
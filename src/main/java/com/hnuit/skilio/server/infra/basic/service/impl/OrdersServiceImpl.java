package com.hnuit.skilio.server.infra.basic.service.impl;

import com.hnuit.skilio.server.infra.basic.entity.Orders;
import com.hnuit.skilio.server.infra.basic.mapper.OrdersMapper;
import com.hnuit.skilio.server.infra.basic.service.IOrdersService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.springframework.stereotype.Service;

/**
 * <p>
 * 订单表：记录用户预约及支付信息 服务实现类
 * </p>
 *
 * @author author
 * @since 2025-04-04
 */
@Service
public class OrdersServiceImpl extends ServiceImpl<OrdersMapper, Orders> implements IOrdersService {

}

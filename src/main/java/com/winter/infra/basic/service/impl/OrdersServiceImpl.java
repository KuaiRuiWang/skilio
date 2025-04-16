package com.winter.infra.basic.service.impl;

import com.winter.infra.basic.entity.Orders;
import com.winter.infra.basic.mapper.OrdersMapper;
import com.winter.infra.basic.service.IOrdersService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.springframework.stereotype.Service;

/**
 * <p>
 * 订单表：记录用户预约及支付信息 服务实现类
 * </p>
 *
 * @author author
 * @since 2025-04-15
 */
@Service
public class OrdersServiceImpl extends ServiceImpl<OrdersMapper, Orders> implements IOrdersService {

}

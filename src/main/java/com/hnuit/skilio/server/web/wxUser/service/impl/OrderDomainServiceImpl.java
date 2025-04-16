package com.hnuit.skilio.server.web.wxUser.service.impl;

import com.alibaba.fastjson2.JSON;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.common.exception.BusinessException;
import com.hnuit.skilio.common.utils.PasswordEncryption;
import com.hnuit.skilio.server.infra.basic.entity.*;
import com.hnuit.skilio.server.infra.basic.service.*;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.OrderCreateDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.OrderVO;
import com.hnuit.skilio.server.web.wxUser.service.OrderDomainService;
import com.hnuit.skilio.server.web.wxUser.websocket.WebSocketServer;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.core.Queue;
import org.springframework.amqp.rabbit.core.RabbitAdmin;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * <p>
 * 订单领域服务实现类
 * </p>
 *
 * @author author
 * @since 2025-04-07
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class OrderDomainServiceImpl implements OrderDomainService {

    private final IOrdersService ordersService;
    private final ISkillCoursesService skillCoursesService;
    private final IUserService userService;
    private final ISkillcoinBalancesService skillcoinBalancesService;
    private final ISkillcoinRecordsService skillcoinRecordsService;

    private final IChatSessionsService chatSessionsService;

    private final IUserOnService userOnService;

    @Value("${skilio.video-key}")
    private String videoKey;

    private final WebSocketServer webSocketServer;

    /**
     * RabbitMQ template for sending messages to queue
     */
    private final RabbitTemplate rabbitTemplate;

    /**
     * RabbitMQ admin for queue management
     */
    private final RabbitAdmin rabbitAdmin;

    /**
     * 创建订单
     * @param orderCreateDTO 订单创建DTO
     * @return 订单VO
     */
    @Override
    @Transactional
    public OrderVO createOrder(OrderCreateDTO orderCreateDTO) {
        // 获取当前用户ID
        Long userId = BaseContext.getCurrentId();
        log.info("创建订单，当前用户ID：{}，订单信息：{}", userId, orderCreateDTO);
        
        // 查询课程信息
        SkillCourses course = skillCoursesService.getById(orderCreateDTO.getCourseId());
        if (course == null) {
            throw new BusinessException("课程不存在");
        }
        
        // 获取卖方用户ID（课程发布人ID）
        Long userSellId = course.getUserId();
        
        // 不能购买自己的课程
        if (userId.equals(userSellId)) {
            throw new BusinessException("不能购买自己的课程");
        }
        
        // 获取课程价格
        BigDecimal coursePrice = course.getSkillcoinPrice();
        
        // 查询买方账户余额
        SkillcoinBalances buyerBalance = getSkillcoinBalance(userId);
        if (buyerBalance == null) {
            throw new BusinessException("买方账户不存在");
        }
        
        // 检查余额是否充足
        if (buyerBalance.getSkillcoinBalance().compareTo(coursePrice) < 0) {
            throw new BusinessException("账户余额不足，请先充值");
        }
        
        // 查询卖方账户余额
        SkillcoinBalances sellerBalance = getSkillcoinBalance(userSellId);
        if (sellerBalance == null) {
            throw new BusinessException("卖方账户不存在");
        }
        
        // 1. 创建订单对象
        Orders order = new Orders();
        order.setCourseId(orderCreateDTO.getCourseId());
        order.setUserBuyId(userId);
        order.setUserSellId(userSellId);
        order.setTotalAmount(coursePrice);
        order.setTransactionMethod(orderCreateDTO.getTransactionMethod());
        order.setStatus("进行中");
        order.setCreateTime(LocalDateTime.now());
        order.setUpdateTime(LocalDateTime.now());
        
        // 2. 保存订单
        boolean saved = ordersService.save(order);
        if (!saved) {
            throw new BusinessException("订单创建失败");
        }
        
        // 3. 更新买方余额（减少）
        BigDecimal newBuyerBalance = buyerBalance.getSkillcoinBalance().subtract(coursePrice);
        buyerBalance.setSkillcoinBalance(newBuyerBalance);
        buyerBalance.setUpdateTime(LocalDateTime.now());
        skillcoinBalancesService.updateById(buyerBalance);
        
        // 4. 更新卖方余额（增加）
//        BigDecimal newSellerBalance = sellerBalance.getSkillcoinBalance().add(coursePrice);
//        sellerBalance.setSkillcoinBalance(newSellerBalance);
//        sellerBalance.setUpdateTime(LocalDateTime.now());
//        skillcoinBalancesService.updateById(sellerBalance);
        
        // 5. 记录买方支出交易
        SkillcoinRecords buyerRecord = new SkillcoinRecords();
        buyerRecord.setAccountId(buyerBalance.getId());
        buyerRecord.setTransactionType("消费");
        buyerRecord.setTransactionAmount(coursePrice.negate()); // 负数表示支出
        buyerRecord.setTransactionMethod(orderCreateDTO.getTransactionMethod());
        buyerRecord.setTransactionTime(LocalDateTime.now());
        buyerRecord.setTransactionDescription("购买课程《" + course.getCourseName() + "》");
        skillcoinRecordsService.save(buyerRecord);
        
        // 6. 记录卖方收入交易
//        SkillcoinRecords sellerRecord = new SkillcoinRecords();
//        sellerRecord.setAccountId(sellerBalance.getId());
//        sellerRecord.setTransactionType("教学收入");
//        sellerRecord.setTransactionAmount(coursePrice); // 正数表示收入
//        sellerRecord.setTransactionMethod(orderCreateDTO.getTransactionMethod());
//        sellerRecord.setTransactionTime(LocalDateTime.now());
//        sellerRecord.setTransactionDescription("售出课程《" + course.getCourseName() + "》");
//        skillcoinRecordsService.save(sellerRecord);
        
        // 返回订单信息
        return convertToOrderVO(order, course);
    }

    /**
     * 获取技能币账户余额信息
     * @param userId 用户ID
     * @return 账户余额信息
     */
    private SkillcoinBalances getSkillcoinBalance(Long userId) {
        LambdaQueryWrapper<SkillcoinBalances> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(SkillcoinBalances::getUserId, userId);
        return skillcoinBalancesService.getOne(queryWrapper);
    }

    /**
     * 获取当前用户的订单列表
     * @return 订单列表
     */
    @Override
    public List<OrderVO> getCurrentUserOrders() {
        Long userId = BaseContext.getCurrentId();
        
        // 查询当前用户的所有订单（包括买方和卖方）
        LambdaQueryWrapper<Orders> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(Orders::getUserBuyId, userId)
                   .or()
                   .eq(Orders::getUserSellId, userId)
                   .orderByDesc(Orders::getCreateTime);
        
        List<Orders> ordersList = ordersService.list(queryWrapper);
        
        return convertToOrderVOList(ordersList);
    }

    /**
     * 获取当前用户购买的订单列表
     * @return 订单列表
     */
    @Override
    public List<OrderVO> getCurrentUserBuyOrders() {
        Long userId = BaseContext.getCurrentId();
        
        // 查询当前用户购买的订单
        LambdaQueryWrapper<Orders> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(Orders::getUserBuyId, userId)
                   .orderByDesc(Orders::getCreateTime);
        
        List<Orders> ordersList = ordersService.list(queryWrapper);
        
        return convertToOrderVOList(ordersList);
    }

    /**
     * 获取当前用户售出的订单列表
     * @return 订单列表
     */
    @Override
    public List<OrderVO> getCurrentUserSellOrders() {
        Long userId = BaseContext.getCurrentId();
        
        // 查询当前用户售出的订单
        LambdaQueryWrapper<Orders> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(Orders::getUserSellId, userId)
                   .orderByDesc(Orders::getCreateTime);
        
        List<Orders> ordersList = ordersService.list(queryWrapper);
        
        return convertToOrderVOList(ordersList);
    }

    /**
     * 根据订单ID获取订单详情
     * @param orderId 订单ID
     * @return 订单VO
     */
    @Override
    public OrderVO getOrderById(Long orderId) {
        Long userId = BaseContext.getCurrentId();
        
        // 查询订单
        Orders order = ordersService.getById(orderId);
        if (order == null) {
            throw new BusinessException("订单不存在");
        }
        
        // 验证订单所属权（只能查看自己作为买方或卖方的订单）
        if (!userId.equals(order.getUserBuyId()) && !userId.equals(order.getUserSellId())) {
            throw new BusinessException("无权限查看该订单");
        }
        
        // 查询课程信息
        SkillCourses course = skillCoursesService.getById(order.getCourseId());
        
        return convertToOrderVO(order, course);
    }

    /**
     * 邀请客户
     * @param sessionsId 课程ID
     * @return 邀请结果
     */
    @Override
    public Long inviteCustomer(Long sessionsId) {
        Long userId = BaseContext.getCurrentId();
        ChatSessions sessions = chatSessionsService.getOne(new LambdaQueryWrapper<ChatSessions>().eq(ChatSessions::getId, sessionsId));
        Long toUser = sessions.getUserBuyId().equals(userId) ? sessions.getUserSellId() : sessions.getUserBuyId();
        UserOn userOn = userOnService.getOne(new QueryWrapper<UserOn>().eq("user_id", toUser));
        if (userOn.getStatus() == 0) {
            throw new BusinessException("接收方用户未登录");
        }
        // 获取订单和课程信息
        Orders order = ordersService.getById(sessions.getOrdersId());
        SkillCourses course = skillCoursesService.getById(sessions.getCourseId());
        
        // 创建包含订单和课程信息的消息对象
        Map<String, Object> messageObj = new HashMap<>();
        messageObj.put("type", "invitation");
        messageObj.put("sessionsId", sessionsId);
        
        // 添加订单信息
        Map<String, Object> orderInfo = new HashMap<>();
        if (order != null) {
            orderInfo.put("id", order.getId());
            orderInfo.put("status", order.getStatus());
            orderInfo.put("totalAmount", order.getTotalAmount());
            orderInfo.put("createTime", order.getCreateTime());
        }
        messageObj.put("order", orderInfo);
        
        // 添加课程信息
        Map<String, Object> courseInfo = new HashMap<>();
        if (course != null) {
            courseInfo.put("id", course.getId());
            courseInfo.put("courseName", course.getCourseName());
            courseInfo.put("imageUrl", course.getImageUrl());
            courseInfo.put("description", course.getDescription());
            courseInfo.put("skillcoinPrice", course.getSkillcoinPrice());
        }
        messageObj.put("course", courseInfo);
        
        // 转换为JSON字符串
        String message = JSON.toJSONString(messageObj);
        // 发送消息
        webSocketServer.sendOneMessage(toUser.toString(), message);
        if (order != null) {
            return order.getId();
        }
        return null;
    }

    /**
     * 接受授课
     * @param sessionsId
     * @return
     */
    @Override
    public String acceptLectures(Long sessionsId) {
        ChatSessions sessions = chatSessionsService.getById(sessionsId);
        Orders order = ordersService.getById(sessions.getOrdersId());
        // 获取授课方ID
        Long teacherId = order.getUserSellId();
        order.setStatus("授课中");
        ordersService.updateById(order);
        String toVideoKey = PasswordEncryption.encrypt(order.getId().toString(), videoKey);

        // 创建队列名称
        String queueName = "skilio.toVideo.queue";
        
        // 检查队列是否存在，不存在则创建
        if (rabbitAdmin.getQueueProperties(queueName) == null) {
            Queue skilioQueue = new Queue(queueName, true);
            rabbitAdmin.declareQueue(skilioQueue);
            log.info("创建消息队列: {}", queueName);
        }
        Map<String, Object> queueMessageMap = new HashMap<>();
        queueMessageMap.put("type", "videoKey");
        queueMessageMap.put("videoKey", toVideoKey);
        queueMessageMap.put("host_id",teacherId);
        queueMessageMap.put("lecturer_id",order.getUserBuyId());
        String queueMessage = JSON.toJSONString(queueMessageMap);
        // 将视频密钥发送到队列
        rabbitTemplate.convertAndSend(queueName,queueMessage);
        log.info("视频密钥已发送到队列: {}", queueName);
        

        
        // 创建发送给授课方的消息对象
        Map<String, Object> messageMap = new HashMap<>();
        messageMap.put("type", "videoKey");
        messageMap.put("videoKey", toVideoKey);
        String messageContent = JSON.toJSONString(messageMap);
        
        // 通过WebSocket将消息推送给授课方
        webSocketServer.sendOneMessage(teacherId.toString(), messageContent);
        log.info("视频密钥已通过WebSocket推送给授课方: {}", teacherId);

        return toVideoKey;
    }

    /**
     * 将Orders对象转换为OrderVO对象
     * @param order Orders对象
     * @param course 课程信息
     * @return OrderVO对象
     */
    private OrderVO convertToOrderVO(Orders order, SkillCourses course) {
        OrderVO orderVO = new OrderVO();
        BeanUtils.copyProperties(order, orderVO);
        
        // 设置课程信息
        if (course != null) {
            orderVO.setCourseName(course.getCourseName());
            orderVO.setCourseImageUrl(course.getImageUrl());
        }
        
        // 设置买方用户信息
        User buyUser = userService.getById(order.getUserBuyId());
        if (buyUser != null) {
            orderVO.setUserBuyName(buyUser.getName());
        }
        
        // 设置卖方用户信息
        User sellUser = userService.getById(order.getUserSellId());
        if (sellUser != null) {
            orderVO.setUserSellName(sellUser.getName());
        }
        
        return orderVO;
    }
    
    /**
     * 将Orders列表转换为OrderVO列表
     * @param ordersList Orders列表
     * @return OrderVO列表
     */
    private List<OrderVO> convertToOrderVOList(List<Orders> ordersList) {
        if (ordersList == null || ordersList.isEmpty()) {
            return new ArrayList<>();
        }
        
        // 获取所有课程ID
        List<Long> courseIds = ordersList.stream()
                                         .map(Orders::getCourseId)
                                         .collect(Collectors.toList());
        
        // 批量查询课程信息
        List<SkillCourses> coursesList = skillCoursesService.listByIds(courseIds);
        
        // 获取所有用户ID
        List<Long> userIds = new ArrayList<>();
        ordersList.forEach(order -> {
            userIds.add(order.getUserBuyId());
            userIds.add(order.getUserSellId());
        });
        
        // 批量查询用户信息
        List<User> usersList = userService.listByIds(userIds);
        
        // 转换为VO
        return ordersList.stream().map(order -> {
            OrderVO orderVO = new OrderVO();
            BeanUtils.copyProperties(order, orderVO);
            
            // 设置课程信息
            coursesList.stream()
                      .filter(course -> course.getId().equals(order.getCourseId()))
                      .findFirst()
                      .ifPresent(course -> {
                          orderVO.setCourseName(course.getCourseName());
                          orderVO.setCourseImageUrl(course.getImageUrl());
                      });
            
            // 设置买方用户信息
            usersList.stream()
                    .filter(user -> user.getId().equals(order.getUserBuyId()))
                    .findFirst()
                    .ifPresent(user -> orderVO.setUserBuyName(user.getName()));
            
            // 设置卖方用户信息
            usersList.stream()
                    .filter(user -> user.getId().equals(order.getUserSellId()))
                    .findFirst()
                    .ifPresent(user -> orderVO.setUserSellName(user.getName()));
            
            return orderVO;
        }).collect(Collectors.toList());
    }
} 
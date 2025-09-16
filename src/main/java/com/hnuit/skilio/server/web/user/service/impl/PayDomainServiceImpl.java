package com.hnuit.skilio.server.web.user.service.impl;

import com.alibaba.fastjson2.JSON;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.common.exception.BusinessException;
import com.hnuit.skilio.common.utils.PasswordEncryption;
import com.hnuit.skilio.server.infra.basic.entity.SkillCourses;
import com.hnuit.skilio.server.infra.basic.entity.SkillcoinBalances;
import com.hnuit.skilio.server.infra.basic.entity.SkillcoinRecords;
import com.hnuit.skilio.server.infra.basic.service.ISkillCoursesService;
import com.hnuit.skilio.server.infra.basic.service.ISkillcoinBalancesService;
import com.hnuit.skilio.server.infra.basic.service.ISkillcoinRecordsService;
import com.hnuit.skilio.server.web.user.service.PayDomainService;
import com.hnuit.skilio.server.web.user.websocket.WebSocketServer;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.core.Queue;
import org.springframework.amqp.rabbit.core.RabbitAdmin;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.annotation.Resource;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@Service("userPayDomainService")
@Slf4j
public class PayDomainServiceImpl implements PayDomainService {

    @Resource
    private ISkillCoursesService skillCoursesService;

    @Resource
    private ISkillcoinBalancesService skillcoinBalancesService;

    @Resource
    private ISkillcoinRecordsService skillcoinRecordsService;

    @Value("${skilio.video-key}")
    private String videoKey;

    @Resource
    private  RabbitTemplate rabbitTemplate;

    @Resource
    private  RabbitAdmin rabbitAdmin;

    @Resource(name = "userWebSocketServer")
    private WebSocketServer webSocketServer;
    @Override
    @Transactional
    public boolean pay(Long courseId) {
        // 获取当前用户ID
        Long userId = BaseContext.getCurrentId();
        // 查询课程信息
        SkillCourses course = skillCoursesService.getById(courseId);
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
        buyerRecord.setTransactionMethod("技能币");
        buyerRecord.setTransactionTime(LocalDateTime.now());
        buyerRecord.setTransactionDescription("购买课程《" + course.getCourseName() + "》");
        skillcoinRecordsService.save(buyerRecord);

        String toVideoKey = PasswordEncryption.encrypt(UUID.randomUUID().toString(), videoKey);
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
        queueMessageMap.put("host_id",course.getUserId());
        queueMessageMap.put("lecturer_id",userId);
        String queueMessage = JSON.toJSONString(queueMessageMap);
        // 将视频密钥发送到队列
        rabbitTemplate.convertAndSend(queueName,queueMessage);
        log.info("视频密钥已发送到队列: {}", queueName);

        // 创建发送给授课方的消息对象
        Map<String, Object> messageMap = new HashMap<>();
        messageMap.put("type", "videoKey");
        messageMap.put("videoKey", toVideoKey);
        String messageContent = JSON.toJSONString(messageMap);

        webSocketServer.sendOneMessage(course.getUserId().toString(),messageContent);
        webSocketServer.sendOneMessage(userId.toString(), messageContent);
        return true;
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

}

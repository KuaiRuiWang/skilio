package com.hnuit.skilio.server.web.admin.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.conditions.update.LambdaUpdateWrapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.hnuit.skilio.common.result.PageResult;
import com.hnuit.skilio.server.infra.basic.entity.Orders;
import com.hnuit.skilio.server.infra.basic.entity.SkillCourses;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.infra.basic.service.IOrdersService;
import com.hnuit.skilio.server.infra.basic.service.ISkillCoursesService;
import com.hnuit.skilio.server.infra.basic.service.IUserService;
import com.hnuit.skilio.server.web.admin.mapper.TransactionMapper;
import com.hnuit.skilio.server.web.admin.pojo.dto.TransactionPageQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.vo.TransactionVO;
import com.hnuit.skilio.server.web.admin.service.TransactionDomainService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.List;

/**
 * 交易管理服务实现类
 */
@Service
@Slf4j
public class TransactionDomainServiceImpl implements TransactionDomainService {

    @Resource
    private TransactionMapper transactionMapper;

    @Resource
    private IOrdersService ordersService;

    @Resource
    private IUserService userService;

    @Resource
    private ISkillCoursesService skillCoursesService;

    /**
     * 手续费率（例如：10%）
     */
    private static final BigDecimal FEE_RATE = new BigDecimal("0.10");

    /**
     * 分页查询交易列表
     *
     * @param dto 查询条件
     * @return 分页结果
     */
    @Override
    public PageResult pageQuery(TransactionPageQueryDTO dto) {
        log.info("分页查询交易数据：{}", dto);

        // 构造分页对象
        Page<TransactionVO> page = new Page<>(dto.getPage(), dto.getPageSize());

        try {
            // 执行分页查询
            IPage<TransactionVO> pageResult = transactionMapper.pageTransaction(
                    page,
                    dto.getOrderId(),
                    dto.getCourseName(),
                    dto.getUserName(),
                    dto.getStatus(),
                    dto.getStartTime(),
                    dto.getEndTime(),
                    dto.getMinAmount(),
                    dto.getMaxAmount()
            );

            // 获取分页结果记录
            List<TransactionVO> records = pageResult.getRecords();

            // 返回分页数据
            return new PageResult(
                    (int)dto.getPage(),
                    (int)dto.getPageSize(),
                    pageResult.getTotal(), 
                    records
            );
        } catch (Exception e) {
            log.error("分页查询交易列表时发生错误：", e);
            return new PageResult(
                    1,
                    10,
                    0, 
                    null
            );
        }
    }

    /**
     * 查询交易详情
     *
     * @param id 交易ID
     * @return 交易详情
     */
    @Override
    public TransactionVO getById(Long id) {
        log.info("查询交易详情，ID：{}", id);
        
        try {
            // 查询订单信息
            Orders order = ordersService.getById(id);
            if (order == null) {
                log.warn("未找到ID为{}的交易", id);
                return null;
            }

            // 查询课程信息
            SkillCourses course = skillCoursesService.getById(order.getCourseId());
            
            // 查询用户信息
            User seller = userService.getById(order.getUserSellId());
            User buyer = userService.getById(order.getUserBuyId());

            // 构建并返回交易VO
            return buildTransactionVO(order, course, seller, buyer);
        } catch (Exception e) {
            log.error("查询交易详情时发生错误：", e);
            return null;
        }
    }

    /**
     * 更新交易状态
     *
     * @param id 交易ID
     * @param status 新状态
     * @return 是否更新成功
     */
    @Override
    public boolean updateStatus(Long id, String status) {
        log.info("更新交易状态，ID：{}，新状态：{}", id, status);
        
        try {
            LambdaUpdateWrapper<Orders> updateWrapper = new LambdaUpdateWrapper<>();
            updateWrapper.eq(Orders::getId, id)
                    .set(Orders::getStatus, status)
                    .set(Orders::getUpdateTime, LocalDateTime.now());
            
            return ordersService.update(updateWrapper);
        } catch (Exception e) {
            log.error("更新交易状态时发生错误：", e);
            return false;
        }
    }

    /**
     * 构建交易VO对象
     *
     * @param order 订单实体
     * @param course 课程实体
     * @param seller 卖方用户
     * @param buyer 买方用户
     * @return 交易VO
     */
    private TransactionVO buildTransactionVO(Orders order, SkillCourses course, User seller, User buyer) {
        // 计算平台手续费
        BigDecimal platformFee = order.getTotalAmount().multiply(FEE_RATE).setScale(2, RoundingMode.HALF_UP);
        
        // 计算实际收入
        BigDecimal actualIncome = order.getTotalAmount().subtract(platformFee).setScale(2, RoundingMode.HALF_UP);
        
        // 构建并返回交易VO
        return TransactionVO.builder()
                .id(order.getId())
                .amount(order.getTotalAmount())
                .createTime(order.getCreateTime())
                .updateTime(order.getUpdateTime())
                .status(order.getStatus())
                .transactionMethod(order.getTransactionMethod())
                .platformFee(platformFee)
                .feePercentage(FEE_RATE.multiply(new BigDecimal("100")) + "%")
                .actualIncome(actualIncome)
                .courseName(course != null ? course.getCourseName() : "未知课程")
                .courseType(course != null ? course.getType() : null)
                .courseImageUrl(course != null ? course.getImageUrl() : null)
                .teacherName(seller != null ? seller.getName() : "未知用户")
                .teacherAvatar(seller != null ? seller.getAvatarUrl() : null)
                .studentName(buyer != null ? buyer.getName() : "未知用户")
                .studentAvatar(buyer != null ? buyer.getAvatarUrl() : null)
                .build();
    }

    /**
     * 获取状态名称
     *
     * @param status 状态编码
     * @return 状态名称
     */
    private String getStatusName(String status) {
        if (status == null) {
            return "未知";
        }
        
        switch (status) {
            case "已完成":
                return "已完成";
            case "进行中":
                return "进行中";
            case "已取消":
                return "已取消";
            case "已退款":
                return "已退款";
            default:
                return "未知";
        }
    }
} 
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
import com.hnuit.skilio.server.web.admin.pojo.vo.OrderVO;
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
        Page<OrderVO> page = new Page<>(dto.getPage(), dto.getPageSize());

        try {
            // 执行分页查询
            IPage<OrderVO> pageResult = transactionMapper.pageTransaction(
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
            List<OrderVO> records = pageResult.getRecords();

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
    public OrderVO getById(Long id) {
        log.info("查询交易详情，ID：{}", id);
        
        try {
            // 查询订单信息
            return transactionMapper.getTransactionDetail(id);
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
} 
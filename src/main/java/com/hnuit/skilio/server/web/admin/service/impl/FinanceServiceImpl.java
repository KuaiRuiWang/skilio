package com.hnuit.skilio.server.web.admin.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.conditions.update.LambdaUpdateWrapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hnuit.skilio.common.result.PageResult;
import com.hnuit.skilio.server.web.admin.mapper.FinanceMapper;
import com.hnuit.skilio.server.web.admin.pojo.dto.TransactionQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.entity.Transaction;
import com.hnuit.skilio.server.web.admin.pojo.vo.FinanceStatisticsVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.TransactionVO;
import com.hnuit.skilio.server.web.admin.service.FinanceService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.annotation.Resource;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.List;

/**
 * 财务管理Service实现类
 */
@Service
@Slf4j
public class FinanceServiceImpl extends ServiceImpl<FinanceMapper, Transaction> implements FinanceService {

    @Resource
    private FinanceMapper financeMapper;

    /**
     * 分页查询交易记录
     *
     * @param queryDTO 查询条件
     * @return 分页结果
     */
    @Override
    public PageResult pageQuery(TransactionQueryDTO queryDTO) {
        log.info("分页查询交易记录，参数：{}", queryDTO);

        // 构建分页对象
        Page<TransactionVO> page = new Page<>(queryDTO.getPage(), queryDTO.getPageSize());

        // 执行分页查询
        IPage<TransactionVO> resultPage = financeMapper.pageQuery(page, queryDTO);

        // 获取记录列表
        List<TransactionVO> records = resultPage.getRecords();

        // 返回分页结果
        return new PageResult(
                queryDTO.getPage(),
                queryDTO.getPageSize(),
                resultPage.getTotal(),
                records
        );
    }

    /**
     * 获取交易详情
     *
     * @param id 交易ID
     * @return 交易详情
     */
    @Override
    public TransactionVO getTransactionById(Long id) {
        log.info("获取交易详情，ID：{}", id);
        return financeMapper.getTransactionById(id);
    }

    /**
     * 更新交易状态
     *
     * @param id     交易ID
     * @param status 交易状态
     * @return 是否成功
     */
    @Override
    @Transactional(rollbackFor = Exception.class)
    public boolean updateTransactionStatus(Long id, String status) {
        log.info("更新交易状态，ID：{}，状态：{}", id, status);

        // 校验状态
        if (!"已完成".equals(status) && !"处理中".equals(status)) {
            log.error("无效的交易状态：{}", status);
            return false;
        }

        // 获取原交易记录
        Transaction transaction = this.getById(id);
        if (transaction == null) {
            log.error("交易记录不存在，ID：{}", id);
            return false;
        }

        // 判断是否已是相同状态
        if (status.equals(transaction.getStatus())) {
            log.info("交易状态已经是：{}，无需更新", status);
            return true;
        }

        // 如果是处理提现为已完成，则需要设置完成时间
        LocalDateTime completedAt = "已完成".equals(status) ? LocalDateTime.now() : null;

        // 构建更新条件
        LambdaUpdateWrapper<Transaction> updateWrapper = new LambdaUpdateWrapper<>();
        updateWrapper.eq(Transaction::getId, id)
                .set(Transaction::getStatus, status)
                .set(completedAt != null, Transaction::getCompletedAt, completedAt);

        // 执行更新
        return this.update(updateWrapper);
    }

    /**
     * 获取财务统计数据
     *
     * @return 财务统计数据
     */
    @Override
    public FinanceStatisticsVO getFinanceStatistics() {
        FinanceStatisticsVO statistics = new FinanceStatisticsVO();
        
        // 获取本月平台收入
        statistics.setMonthlyIncome(financeMapper.getMonthlyIncome());
        
        // 获取本月提现总额
        statistics.setMonthlyWithdrawal(financeMapper.getMonthlyWithdrawal());
        
        // 获取本月充值总额
        statistics.setMonthlyRecharge(financeMapper.getMonthlyRecharge());
        
        // 获取待处理提现数量
        statistics.setPendingWithdrawals(financeMapper.getPendingWithdrawals());
        
        return statistics;
    }

    /**
     * 计算增长率
     *
     * @param current 当前值
     * @param last    上期值
     * @return 增长率（百分比）
     */
    // 增长率计算方法
    private Double calculateGrowthRate(BigDecimal current, BigDecimal last) {
        if (last == null || last.compareTo(BigDecimal.ZERO) == 0) {
            return current.compareTo(BigDecimal.ZERO) > 0 ? 100.0 : 0.0;
        }

        return current.subtract(last)
                .multiply(new BigDecimal("100"))
                .divide(last, 2, RoundingMode.HALF_UP)
                .doubleValue();
    }
} 
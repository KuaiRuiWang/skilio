package com.hnuit.skilio.server.web.admin.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.hnuit.skilio.server.web.admin.pojo.entity.Transaction;
import com.hnuit.skilio.server.web.admin.pojo.dto.TransactionQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.vo.TransactionVO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Map;

/**
 * 财务管理Mapper接口
 */
@Mapper
public interface FinanceMapper extends BaseMapper<Transaction> {

    /**
     * 分页查询交易记录
     *
     * @param page  分页参数
     * @param query 查询条件
     * @return 分页结果
     */
    IPage<TransactionVO> pageQuery(
            Page<TransactionVO> page,
            @Param("query") TransactionQueryDTO query
    );

    /**
     * 获取交易详情
     *
     * @param id 交易ID
     * @return 交易详情
     */
    TransactionVO getTransactionById(@Param("id") Long id);

    /**
     * 获取财务统计数据
     *
     * @param startTime 开始时间
     * @param endTime   结束时间
     * @return 财务统计数据
     */
    Map<String, Object> getFinanceStatistics(
            @Param("startTime") LocalDateTime startTime,
            @Param("endTime") LocalDateTime endTime
    );

    /**
     * 获取本月充值总额
     */
    BigDecimal getCurrentMonthDepositTotal();

    /**
     * 获取上月充值总额
     */
    BigDecimal getLastMonthDepositTotal();

    /**
     * 获取本月提现总额
     */
    BigDecimal getCurrentMonthWithdrawalTotal();

    /**
     * 获取上月提现总额
     */
    BigDecimal getLastMonthWithdrawalTotal();

    /**
     * 获取本月退款总额
     */
    BigDecimal getCurrentMonthRefundTotal();

    /**
     * 获取上月退款总额
     */
    BigDecimal getLastMonthRefundTotal();

    /**
     * 获取待处理提现笔数
     */
    Integer getPendingWithdrawalCount();

    /**
     * 获取待处理提现总额
     */
    BigDecimal getPendingWithdrawalAmount();

    // 获取本月平台收入
    BigDecimal getMonthlyIncome();
    
    // 获取本月提现总额
    BigDecimal getMonthlyWithdrawal();
    
    // 获取本月充值总额
    BigDecimal getMonthlyRecharge();
    
    // 获取待处理提现数量
    Integer getPendingWithdrawals();
} 
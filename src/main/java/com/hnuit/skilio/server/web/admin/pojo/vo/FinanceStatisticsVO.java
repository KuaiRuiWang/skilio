package com.hnuit.skilio.server.web.admin.pojo.vo;

import lombok.Data;
import java.math.BigDecimal;

/**
 * 财务统计VO对象
 */
@Data
public class FinanceStatisticsVO {
    // 本月平台收入
    private BigDecimal monthlyIncome;
    
    // 本月提现总额
    private BigDecimal monthlyWithdrawal;
    
    // 本月充值总额
    private BigDecimal monthlyRecharge;
    
    // 待处理提现数量
    private Integer pendingWithdrawals;
} 
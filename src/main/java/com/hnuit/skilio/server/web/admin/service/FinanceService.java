package com.hnuit.skilio.server.web.admin.service;

import com.hnuit.skilio.common.result.PageResult;
import com.hnuit.skilio.server.web.admin.pojo.dto.TransactionQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.vo.FinanceStatisticsVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.TransactionVO;

/**
 * 财务管理Service接口
 */
public interface FinanceService {

    /**
     * 分页查询交易记录
     *
     * @param queryDTO 查询条件
     * @return 分页结果
     */
    PageResult pageQuery(TransactionQueryDTO queryDTO);

    /**
     * 获取交易详情
     *
     * @param id 交易ID
     * @return 交易详情
     */
    TransactionVO getTransactionById(Long id);

    /**
     * 更新交易状态
     *
     * @param id     交易ID
     * @param status 交易状态
     * @return 是否成功
     */
    boolean updateTransactionStatus(Long id, String status);

    /**
     * 获取财务统计数据
     *
     * @return 财务统计数据
     */
    FinanceStatisticsVO getFinanceStatistics();
} 
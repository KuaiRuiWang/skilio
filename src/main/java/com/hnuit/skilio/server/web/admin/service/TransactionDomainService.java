package com.hnuit.skilio.server.web.admin.service;

import com.hnuit.skilio.common.result.PageResult;
import com.hnuit.skilio.server.web.admin.pojo.dto.TransactionPageQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.vo.TransactionVO;

/**
 * 交易管理服务接口
 */
public interface TransactionDomainService {

    /**
     * 分页查询交易列表
     *
     * @param transactionPageQueryDTO 查询条件
     * @return 分页结果
     */
    PageResult pageQuery(TransactionPageQueryDTO transactionPageQueryDTO);

    /**
     * 查询交易详情
     *
     * @param id 交易ID
     * @return 交易详情
     */
    TransactionVO getById(Long id);

    /**
     * 更新交易状态
     *
     * @param id 交易ID
     * @param status 新状态
     * @return 是否更新成功
     */
    boolean updateStatus(Long id, String status);
} 
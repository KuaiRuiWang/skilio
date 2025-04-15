package com.hnuit.skilio.server.web.admin.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.hnuit.skilio.server.infra.basic.entity.Orders;
import com.hnuit.skilio.server.web.admin.pojo.vo.TransactionVO;
import org.apache.ibatis.annotations.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.Date;

/**
 * 交易管理Mapper接口
 */
@Repository
public interface TransactionMapper extends BaseMapper<Orders> {

    /**
     * 分页查询交易列表，关联用户表和技能课程表
     * 
     * @param page 分页参数
     * @param orderId 订单ID，可为null
     * @param courseName 课程名称，可为null
     * @param userName 用户名（买方或卖方），可为null
     * @param status 订单状态，可为null
     * @param startTime 开始时间，可为null
     * @param endTime 结束时间，可为null
     * @param minAmount 最小金额，可为null
     * @param maxAmount 最大金额，可为null
     * @return 交易列表分页结果
     */
    IPage<TransactionVO> pageTransaction(
            Page<TransactionVO> page,
            @Param("orderId") Long orderId,
            @Param("courseName") String courseName,
            @Param("userName") String userName,
            @Param("status") String status,
            @Param("startTime") Date startTime,
            @Param("endTime") Date endTime,
            @Param("minAmount") BigDecimal minAmount,
            @Param("maxAmount") BigDecimal maxAmount
    );
    
    /**
     * 根据订单ID查询交易详情
     * 
     * @param orderId 订单ID
     * @return 交易详情
     */
    TransactionVO getTransactionDetail(@Param("orderId") Long orderId);
} 
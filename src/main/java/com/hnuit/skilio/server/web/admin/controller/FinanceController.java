package com.hnuit.skilio.server.web.admin.controller;

import com.baomidou.mybatisplus.core.metadata.IPage;
import com.hnuit.skilio.common.result.PageResult;
import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.admin.pojo.dto.TransactionQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.vo.FinanceStatisticsVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.TransactionVO;
import com.hnuit.skilio.server.web.admin.service.FinanceService;
import com.hnuit.skilio.server.web.admin.annotation.OperationLog;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;

/**
 * 财务管理Controller
 */
@RestController
@RequestMapping("/admin/finance")
@Tag(name = "财务管理", description = "财务管理相关接口")
@Slf4j
public class FinanceController {

    @Resource
    private FinanceService financeService;

    /**
     * 分页查询交易记录
     *
     * @param queryDTO 查询条件
     * @return 分页结果
     */
    @GetMapping("/page")
    @Operation(summary = "分页查询交易记录", description = "根据条件分页查询交易记录")
    @OperationLog(value = "查询交易记录", operationType = "query", operationModule = "财务管理")
    public Result<PageResult> page(TransactionQueryDTO queryDTO) {
        log.info("分页查询交易记录，参数：{}", queryDTO);
        PageResult pageResult = financeService.pageQuery(queryDTO);
        return Result.success(pageResult);
    }

    /**
     * 获取交易详情
     *
     * @param id 交易ID
     * @return 交易详情
     */
    @GetMapping("/{id}")
    @Operation(summary = "获取交易详情", description = "根据ID获取交易详情")
    @OperationLog(value = "查看交易详情", operationType = "query", operationModule = "财务管理")
    public Result<TransactionVO> getById(@PathVariable Long id) {
        log.info("获取交易详情，ID：{}", id);
        TransactionVO transactionVO = financeService.getTransactionById(id);
        if (transactionVO != null) {
            return Result.success(transactionVO);
        }
        return Result.error("交易记录不存在");
    }

    /**
     * 更新交易状态
     *
     * @param id     交易ID
     * @param status 交易状态
     * @return 操作结果
     */
    @PostMapping("/status")
    @Operation(summary = "更新交易状态", description = "更新交易状态，如将提现的'处理中'改为'已完成'")
    @OperationLog(value = "更新交易状态", operationType = "edit", operationModule = "财务管理")
    public Result<String> updateStatus(@RequestParam Long id, @RequestParam String status) {
        log.info("更新交易状态，ID：{}，状态：{}", id, status);

        // 校验参数
        if (id == null || status == null || status.isEmpty()) {
            return Result.error("参数不完整");
        }

        // 校验状态值
        if (!"已完成".equals(status) && !"处理中".equals(status)) {
            return Result.error("无效的状态值");
        }

        boolean success = financeService.updateTransactionStatus(id, status);
        if (success) {
            return Result.success("状态更新成功");
        }
        return Result.error("状态更新失败");
    }

    /**
     * 获取财务统计数据
     *
     * @return 财务统计数据
     */
    @GetMapping("/statistics")
    @Operation(summary = "获取财务统计数据", description = "获取平台充值、提现、收入等统计数据")
    @OperationLog(value = "获取财务统计", operationType = "query", operationModule = "财务管理")
    public Result<FinanceStatisticsVO> getStatistics() {
        log.info("获取财务统计数据");
        FinanceStatisticsVO statistics = financeService.getFinanceStatistics();
        return Result.success(statistics);
    }
} 
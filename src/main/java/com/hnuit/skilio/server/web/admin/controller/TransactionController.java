package com.hnuit.skilio.server.web.admin.controller;

import com.hnuit.skilio.common.result.PageResult;
import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.admin.pojo.dto.TransactionPageQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.vo.OrderVO;
import com.hnuit.skilio.server.web.admin.service.TransactionDomainService;
import com.hnuit.skilio.server.web.admin.annotation.OperationLog;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import javax.servlet.http.HttpServletRequest;

/**
 * 交易管理控制器
 */
@RestController("adminTransactionController")
@RequestMapping("/admin/transaction")
@Tag(name = "交易管理", description = "交易管理相关接口")
@Slf4j
public class TransactionController {

    @Resource
    private TransactionDomainService transactionDomainService;

    /**
     * 分页查询交易列表
     * 
     * @param transactionPageQueryDTO 查询条件
     * @return 分页结果
     */
    @GetMapping("/page")
    @Operation(summary = "交易分页查询", description = "根据条件分页查询交易列表")
    @OperationLog(value = "查询交易列表", operationType = "query", operationModule = "交易管理")
    public Result<PageResult> page(TransactionPageQueryDTO transactionPageQueryDTO) {
        log.info("交易分页查询，参数为：{}", transactionPageQueryDTO);
        PageResult pageResult = transactionDomainService.pageQuery(transactionPageQueryDTO);
        return Result.success(pageResult);
    }

    /**
     * 查询交易详情
     * 
     * @param id 交易ID
     * @return 交易详情
     */
    @GetMapping("/{id}")
    @Operation(summary = "查询交易详情", description = "根据ID查询交易详情")
    @OperationLog(value = "查看交易详情", operationType = "query", operationModule = "交易管理")
    public Result<OrderVO> getById(@PathVariable Long id) {
        log.info("查询交易详情，ID：{}", id);
        OrderVO transaction = transactionDomainService.getById(id);
        if (transaction != null) {
            return Result.success(transaction);
        }
        return Result.error("未找到该交易");
    }

    /**
     * 更新交易状态
     * 
     * @param id 交易ID
     * @param status 新状态
     * @return 操作结果
     */
    @PostMapping("/status")
    @Operation(summary = "更新交易状态", description = "更新指定交易的状态")
    @OperationLog(value = "更新交易状态", operationType = "edit", operationModule = "交易管理")
    public Result<String> updateStatus(@RequestParam Long id, @RequestParam String status) {
        log.info("更新交易状态，ID：{}，新状态：{}", id, status);
        
        // 校验状态值
        if (!isValidStatus(status)) {
            return Result.error("无效的状态值");
        }
        
        boolean success = transactionDomainService.updateStatus(id, status);
        if (success) {
            return Result.success("状态更新成功");
        }
        return Result.error("状态更新失败");
    }
    
    /**
     * 校验状态值是否有效
     * 
     * @param status 状态值
     * @return 是否有效
     */
    private boolean isValidStatus(String status) {
        return "已完成".equals(status) || "进行中".equals(status)
                || "已取消".equals(status) || "已退款".equals(status);
    }
} 
package com.hnuit.skilio.server.web.admin.controller;

import com.hnuit.skilio.common.result.PageResult;
import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.web.admin.pojo.dto.UserPageQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.vo.UserStatsVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.UserVO;
import com.hnuit.skilio.server.web.admin.service.UserService;
import com.hnuit.skilio.server.web.admin.annotation.OperationLog;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * 用户管理控制器
 */
@RestController
@RequestMapping("/admin/user")
@Tag(name = "用户管理接口", description = "用户管理相关接口")
@Slf4j
public class UserController {

    @Autowired
    private UserService userService;

    /**
     * 获取用户统计信息
     * @return 用户统计信息
     */
    @GetMapping("/stats")
    @Operation(summary = "获取用户统计信息", description = "获取用户总数和今日新增等统计数据")
    @OperationLog(value = "获取用户统计", operationType = "query", operationModule = "用户管理")
    public Result<UserStatsVO> getUserStats() {
        log.info("获取用户统计信息");
        UserStatsVO userStats = userService.getUserStats();
        return Result.success(userStats);
    }

    /**
     * 分页查询用户
     * @param userPageQueryDTO 查询条件
     * @return 用户分页结果
     */
    @GetMapping("/page")
    @Operation(summary = "分页查询用户", description = "根据条件分页查询用户")
    @OperationLog(value = "查询用户列表", operationType = "query", operationModule = "用户管理")
    public Result<PageResult> page(UserPageQueryDTO userPageQueryDTO) {
        log.info("分页查询用户: {}", userPageQueryDTO);
        PageResult pageResult = userService.pageUsers(userPageQueryDTO);
        return Result.success(pageResult);
    }

    /**
     * 根据ID查询用户详情
     * @param id 用户ID
     * @return 用户详情
     */
    @GetMapping("/{id}")
    @Operation(summary = "根据ID查询用户详情", description = "根据ID查询用户详情")
    @OperationLog(value = "查看用户详情", operationType = "query", operationModule = "用户管理")
    public Result<UserVO> getById(@Parameter(description = "用户ID") @PathVariable Long id) {
        log.info("根据ID查询用户详情: {}", id);
        UserVO userVO = userService.getUserById(id);
        return Result.success(userVO);
    }

    /**
     * 更新用户信息
     * @param user 用户信息
     * @return 操作结果
     */
    @PutMapping
    @Operation(summary = "更新用户信息", description = "更新用户信息")
    @OperationLog(value = "更新用户信息", operationType = "edit", operationModule = "用户管理")
    public Result<String> update(@RequestBody User user) {
        log.info("更新用户信息: {}", user);
        userService.updateUser(user);
        return Result.success();
    }

    /**
     * 删除用户
     * @param id 用户ID
     * @return 操作结果
     */
    @DeleteMapping("/{id}")
    @Operation(summary = "删除用户", description = "根据ID删除用户")
    @OperationLog(value = "删除用户", operationType = "delete", operationModule = "用户管理")
    public Result<String> delete(@Parameter(description = "用户ID") @PathVariable Long id) {
        log.info("删除用户: {}", id);
        userService.deleteUser(id);
        return Result.success();
    }

    /**
     * 批量删除用户
     * @param ids 用户ID列表
     * @return 操作结果
     */
    @DeleteMapping("/batch")
    @Operation(summary = "批量删除用户", description = "批量删除用户")
    @OperationLog(value = "批量删除用户", operationType = "delete", operationModule = "用户管理")
    public Result<String> batchDelete(@RequestBody List<Long> ids) {
        log.info("批量删除用户: {}", ids);
        userService.batchDeleteUsers(ids);
        return Result.success();
    }

    /**
     * 修改用户状态
     * @param id 用户ID
     * @param status 状态
     * @return 操作结果
     */
    @PutMapping("/status")
    @Operation(summary = "修改用户状态", description = "修改用户状态")
    @OperationLog(value = "修改用户状态", operationType = "edit", operationModule = "用户管理")
    public Result<String> updateStatus(
            @Parameter(description = "用户ID") @RequestParam Long id,
            @Parameter(description = "状态") @RequestParam String status) {
        log.info("修改用户状态: id={}, status={}", id, status);
        userService.updateUserStatus(id, status);
        return Result.success();
    }

    /**
     * 批量修改用户状态
     * @param requestBody 包含用户ID列表和状态的请求体
     * @return 操作结果
     */
    @PutMapping("/status/batch")
    @Operation(summary = "批量修改用户状态", description = "批量修改用户状态")
    @OperationLog(value = "批量修改用户状态", operationType = "edit", operationModule = "用户管理")
    public Result<String> batchUpdateStatus(@RequestBody Map<String, Object> requestBody) {
        List<Long> ids = ((List<?>) requestBody.get("ids")).stream()
                .map(id -> {
                    if (id instanceof Integer) {
                        return ((Integer) id).longValue();
                    }
                    if (id instanceof String) {
                        return Long.parseLong((String) id);
                    }
                    return (Long) id;
                })
                .collect(Collectors.toList());
        String status = (String) requestBody.get("status");
        
        log.info("批量修改用户状态: ids={}, status={}", ids, status);
        userService.batchUpdateUsersStatus(ids, status);
        return Result.success();
    }

    /**
     * 批量修改用户状态（POST方法）
     * @param requestBody 包含用户ID列表和状态的请求体
     * @return 操作结果
     */
    @PostMapping("/status/batch")
    @Operation(summary = "批量修改用户状态（POST方法）", description = "批量修改用户状态，支持POST请求")
    @OperationLog(value = "批量修改用户状态", operationType = "edit", operationModule = "用户管理")
    public Result<String> batchUpdateStatusPost(@RequestBody Map<String, Object> requestBody) {
        return batchUpdateStatus(requestBody);
    }
} 
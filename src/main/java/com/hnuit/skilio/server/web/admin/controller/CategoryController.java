package com.hnuit.skilio.server.web.admin.controller;

import com.hnuit.skilio.common.result.PageResult;
import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.admin.pojo.dto.CategoryDTO;
import com.hnuit.skilio.server.web.admin.pojo.dto.CategoryPageQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.vo.CategoryVO;
import com.hnuit.skilio.server.web.admin.service.CategoryService;
import com.hnuit.skilio.server.web.admin.annotation.OperationLog;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 分类管理控制器
 */
@RestController
@RequestMapping("/admin/category")
@Tag(name = "分类管理", description = "分类管理相关接口")
@Slf4j
public class CategoryController {

    @Resource
    private CategoryService categoryService;

    /**
     * 分页查询分类
     */
    @GetMapping("/page")
    @Operation(summary = "分类分页查询", description = "分类分页查询")
    @OperationLog(value = "查询分类列表", operationType = "query", operationModule = "分类管理")
    public Result<PageResult> page(CategoryPageQueryDTO categoryPageQueryDTO) {
        log.info("分页查询分类：{}", categoryPageQueryDTO);
        PageResult pageResult = categoryService.pageQuery(categoryPageQueryDTO);
        return Result.success(pageResult);
    }

    /**
     * 根据ID查询分类详情
     */
    @GetMapping("/{id}")
    @Operation(summary = "根据ID查询分类详情", description = "根据ID查询分类详情")
    @OperationLog(value = "查看分类详情", operationType = "query", operationModule = "分类管理")
    public Result<CategoryVO> getById(@PathVariable("id") Long id) {
        log.info("根据ID查询分类详情：{}", id);
        CategoryVO categoryVO = categoryService.getById(id);
        return Result.success(categoryVO);
    }

    /**
     * 新增分类
     */
    @PostMapping
    @Operation(summary = "新增分类", description = "新增分类")
    @OperationLog(value = "新增分类", operationType = "add", operationModule = "分类管理")
    public Result<String> save(@RequestBody @Validated CategoryDTO categoryDTO) {
        log.info("新增分类：{}", categoryDTO);
        categoryService.save(categoryDTO);
        return Result.success();
    }

    /**
     * 修改分类
     */
    @PutMapping
    @Operation(summary = "修改分类", description = "修改分类")
    @OperationLog(value = "修改分类", operationType = "edit", operationModule = "分类管理")
    public Result<String> update(@RequestBody @Validated CategoryDTO categoryDTO) {
        log.info("修改分类：{}", categoryDTO);
        categoryService.update(categoryDTO);
        return Result.success();
    }

    /**
     * 启用/禁用分类
     */
    @PostMapping("/status/{status}")
    @Operation(summary = "启用/禁用分类", description = "启用/禁用分类")
    @OperationLog(value = "修改分类状态", operationType = "edit", operationModule = "分类管理")
    public Result<String> updateStatus(
            @PathVariable("status") Integer status,
            @RequestParam("id") Long id) {
        log.info("启用/禁用分类：id={}, status={}", id, status);
        categoryService.updateStatus(id, status);
        return Result.success();
    }

    /**
     * 删除分类
     */
    @DeleteMapping("/{id}")
    @Operation(summary = "删除分类", description = "删除分类")
    @OperationLog(value = "删除分类", operationType = "delete", operationModule = "分类管理")
    public Result<String> delete(@PathVariable Long id) {
        log.info("删除分类：{}", id);
        categoryService.delete(id);
        return Result.success();
    }

    /**
     * 获取所有分类列表 (用于下拉选择)
     */
    @GetMapping("/list")
    @Operation(summary = "获取所有分类列表", description = "获取所有可用的分类，用于下拉选择")
    @OperationLog(value = "获取所有分类", operationType = "query", operationModule = "分类管理")
    public Result<List<Map<String, Object>>> getAllCategories() {
        log.info("获取所有分类列表");
        List<CategoryVO> categories = categoryService.listAllCategories();
        
        // 将分类数据转换为前端所需的格式，并确保id为字符串类型
        List<Map<String, Object>> result = new ArrayList<>();
        for (CategoryVO category : categories) {
            Map<String, Object> map = new HashMap<>();
            map.put("id", String.valueOf(category.getId())); // 转换为字符串
            map.put("name", category.getName());
            map.put("status", category.getStatus());
            result.add(map);
        }
        
        return Result.success(result);
    }
} 
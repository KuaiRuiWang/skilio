package com.hnuit.skilio.server.web.admin.controller;

import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.admin.pojo.dto.SkillBatchOperationDTO;
import com.hnuit.skilio.server.web.admin.pojo.dto.SkillCourseDTO;
import com.hnuit.skilio.server.web.admin.pojo.dto.SkillCoursePageQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.vo.SkillCourseVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.SkillStatsVO;
import com.hnuit.skilio.server.web.admin.service.SkillCourseService;
import com.hnuit.skilio.server.web.admin.annotation.OperationLog;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 技能课程管理Controller
 */
@RestController
@RequestMapping("/admin/skill")
@Tag(name = "技能课程管理接口", description = "提供技能课程的增删改查功能")
@Slf4j
public class SkillCourseController {

    @Resource
    private SkillCourseService skillCourseService;

    /**
     * 分页查询技能列表
     */
    @Operation(summary = "分页查询技能列表")
    @PostMapping("/page")
    @OperationLog(value = "查询技能列表", operationType = "query", operationModule = "技能管理")
    public Result<Page<SkillCourseVO>> page(@RequestBody SkillCoursePageQueryDTO queryDTO) {
        log.info("分页查询技能列表，参数：{}", queryDTO);
        Page<SkillCourseVO> page = skillCourseService.pageSkillCourses(queryDTO);
        return Result.success(page);
    }

    /**
     * 获取技能详情
     */
    @Operation(summary = "获取技能详情")
    @GetMapping("/{id}")
    @OperationLog(value = "查看技能详情", operationType = "query", operationModule = "技能管理")
    public Result<SkillCourseVO> getById(
            @Parameter(description = "技能ID") @PathVariable Long id) {
        log.info("查询技能详情，ID：{}", id);
        SkillCourseVO skillCourse = skillCourseService.getSkillCourseById(id);
        return Result.success(skillCourse);
    }

    /**
     * 新增技能
     */
    @Operation(summary = "新增技能")
    @PostMapping
    @OperationLog(value = "新增技能", operationType = "add", operationModule = "技能管理")
    public Result<Boolean> add(@RequestBody SkillCourseDTO skillCourseDTO) {
        log.info("新增技能，参数：{}", skillCourseDTO);
        boolean success = skillCourseService.addSkillCourse(skillCourseDTO);
        return Result.success(success);
    }

    /**
     * 修改技能
     */
    @Operation(summary = "修改技能")
    @PutMapping
    @OperationLog(value = "修改技能", operationType = "edit", operationModule = "技能管理")
    public Result<Boolean> update(@RequestBody SkillCourseDTO skillCourseDTO) {
        log.info("修改技能，参数：{}", skillCourseDTO);
        boolean success = skillCourseService.updateSkillCourse(skillCourseDTO);
        return Result.success(success);
    }

    /**
     * 删除技能
     */
    @Operation(summary = "删除技能")
    @DeleteMapping("/{id}")
    @OperationLog(value = "删除技能", operationType = "delete", operationModule = "技能管理")
    public Result<Boolean> delete(
            @Parameter(description = "技能ID") @PathVariable Long id) {
        log.info("删除技能，ID：{}", id);
        boolean success = skillCourseService.deleteSkillCourse(id);
        return Result.success(success);
    }

    /**
     * 审核技能
     */
    @Operation(summary = "审核技能")
    @PutMapping("/audit/{id}/{status}")
    @OperationLog(value = "审核技能", operationType = "edit", operationModule = "技能管理")
    public Result<Boolean> audit(
            @Parameter(description = "技能ID") @PathVariable Long id,
            @Parameter(description = "审核状态：approved或rejected") @PathVariable String status,
            @Parameter(description = "拒绝理由(拒绝时必传)") @RequestParam(required = false) String rejectReason) {
        log.info("审核技能，ID：{}，状态：{}，拒绝理由：{}", id, status, rejectReason);
        boolean success = skillCourseService.updateSkillStatus(id, status, rejectReason);
        return Result.success(success);
    }

    /**
     * 批量操作技能
     */
    @Operation(summary = "批量操作技能")
    @PostMapping("/batch")
    @OperationLog(value = "批量操作技能", operationType = "edit", operationModule = "技能管理")
    public Result<Boolean> batchOperate(@RequestBody SkillBatchOperationDTO batchDTO) {
        log.info("批量操作技能，参数：{}", batchDTO);
        boolean success = skillCourseService.batchOperateSkill(batchDTO);
        return Result.success(success);
    }

    /**
     * 获取技能统计数据
     */
    @Operation(summary = "获取技能统计数据")
    @GetMapping("/stats")
    @OperationLog(value = "获取技能统计", operationType = "query", operationModule = "技能管理")
    public Result<SkillStatsVO> getStats() {
        log.info("获取技能统计数据");
        SkillStatsVO stats = skillCourseService.getSkillStats();
        
        // 获取热门分类
        List<Map<String, Object>> topCategories = skillCourseService.getTopCategories(3);
        stats.setTopCategories(topCategories);
        
        return Result.success(stats);
    }

    /**
     * 获取所有分类选项 (用于前端下拉选择)
     */
    @Operation(summary = "获取所有分类选项")
    @GetMapping("/categories")
    @OperationLog(value = "获取技能分类", operationType = "query", operationModule = "技能管理")
    public Result<List<Map<String, Object>>> getCategories() {
        log.info("获取所有分类选项");
        // 从分类表中获取所有有效的分类，而不是热门分类统计
        List<Map<String, Object>> categories = skillCourseService.getAllCategories();
        return Result.success(categories);
    }
} 
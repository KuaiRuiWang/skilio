package com.hnuit.skilio.server.web.admin.controller;

import com.baomidou.mybatisplus.core.metadata.IPage;
import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.admin.pojo.dto.AchievementDTO;
import com.hnuit.skilio.server.web.admin.pojo.dto.AchievementQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.vo.AchievementVO;
import com.hnuit.skilio.server.web.admin.service.AchievementService;
import com.hnuit.skilio.server.web.admin.annotation.OperationLog;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

/**
 * 成就管理控制器
 */
@Slf4j
@RestController
@RequestMapping("/admin/achievement")
@RequiredArgsConstructor
@Tag(name = "成就管理", description = "成就管理相关接口")
public class AchievementController {
    
    /**
     * 成就服务接口
     */
    private final AchievementService achievementService;
    
    /**
     * 分页查询成就列表
     * 
     * @param queryDTO 查询参数
     * @return 分页结果
     */
    @GetMapping("/page")
    @Operation(summary = "成就分页查询", description = "成就分页查询")
    @OperationLog(value = "查询成就列表", operationType = "query", operationModule = "成就管理")
    public Result<IPage<AchievementVO>> page(AchievementQueryDTO queryDTO) {
        log.info("分页查询成就列表，参数: {}", queryDTO);
        IPage<AchievementVO> page = achievementService.pageAchievements(queryDTO);
        return Result.success(page);
    }
    
    /**
     * 根据ID获取成就
     * 
     * @param id 成就ID
     * @return 成就信息
     */
    @GetMapping("/{id}")
    @Operation(summary = "根据ID获取成就", description = "根据ID获取成就")
    @OperationLog(value = "查看成就详情", operationType = "query", operationModule = "成就管理")
    public Result<AchievementVO> getById(@PathVariable("id") Long id) {
        log.info("获取成就信息，ID: {}", id);
        AchievementVO achievement = achievementService.getAchievementById(id);
        return Result.success(achievement);
    }
    
    /**
     * 新增成就
     * 
     * @param achievementDTO 成就信息
     * @return 成功返回true
     */
    @PostMapping
    @Operation(summary = "新增成就", description = "新增成就")
    @OperationLog(value = "新增成就", operationType = "add", operationModule = "成就管理")
    public Result<Boolean> add(@RequestBody @Validated AchievementDTO achievementDTO) {
        log.info("新增成就，参数: {}", achievementDTO);
        boolean result = achievementService.addAchievement(achievementDTO);
        return Result.success(result);
    }
    
    /**
     * 更新成就
     * 
     * @param achievementDTO 成就信息
     * @return 成功返回true
     */
    @PutMapping
    @Operation(summary = "修改成就", description = "修改成就")
    @OperationLog(value = "修改成就", operationType = "edit", operationModule = "成就管理")
    public Result<Boolean> update(@RequestBody @Validated AchievementDTO achievementDTO) {
        log.info("更新成就，参数: {}", achievementDTO);
        if (achievementDTO.getId() == null) {
            return Result.error("成就ID不能为空");
        }
        boolean result = achievementService.updateAchievement(achievementDTO);
        return Result.success(result);
    }
    
    /**
     * 删除成就
     * 
     * @param id 成就ID
     * @return 成功返回true
     */
    @DeleteMapping("/{id}")
    @Operation(summary = "删除成就", description = "删除成就")
    @OperationLog(value = "删除成就", operationType = "delete", operationModule = "成就管理")
    public Result<Boolean> delete(@PathVariable("id") Long id) {
        log.info("删除成就，ID: {}", id);
        boolean result = achievementService.deleteAchievement(id);
        return Result.success(result);
    }
} 
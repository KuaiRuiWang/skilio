package com.hnuit.skilio.server.web.user.controller;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.user.pojo.vo.SkillCategoryVO;
import com.hnuit.skilio.server.web.user.service.SkillCategoryDomainService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.annotation.Resource;
import java.util.List;

@Slf4j
@Tag(name = "网页端技能分类管理", description = "网页端技能分类相关接口")
@RestController("webSkillCategoryController")
@RequestMapping("/course/course")
public class SkillCategoryController {

    @Resource
    private SkillCategoryDomainService skillCategoryDomainService;

    @Operation(summary = "获取所有可用的技能分类", description = "获取所有状态为启用的技能分类列表")
    @GetMapping("/categories")
    public Result<List<SkillCategoryVO>> listCategories() {
        List<SkillCategoryVO> result = skillCategoryDomainService.listCategories();
        log.info("查询技能分类列表成功，返回{}条记录", result.size());
        return Result.success(result);
    }
}
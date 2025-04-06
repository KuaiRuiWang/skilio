package com.hnuit.skilio.server.web.wxUser.controller;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.common.utils.BeanCopyUtils;
import com.hnuit.skilio.server.infra.basic.entity.SkillCategories;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.CategoriesVO;
import com.hnuit.skilio.server.web.wxUser.service.CategoriesDomainService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.BeanUtils;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.annotation.Resource;
import java.util.List;

@Slf4j
@Tag(name = "分类管理", description = "技能分类等信息")
@RestController("wxCategoriesController")
@RequestMapping("/wxUser/categories")
public class CategoriesController {

    @Resource
    private CategoriesDomainService categoriesDomainService;


    @GetMapping
    @Operation(summary = "获取技能分类列表", description = "获取技能分类列表")
    public Result<List<CategoriesVO>> getSkillCategoriesList() {
        List<SkillCategories> skillCategoriesList = categoriesDomainService.getSkillCategoriesList();
        List<CategoriesVO> categoriesVOList = BeanCopyUtils.copyListProperties(skillCategoriesList, CategoriesVO.class);
        return Result.success(categoriesVOList);
    }

}

package com.hnuit.skilio.server.web.user.controller;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.user.pojo.dto.LearnDTO;
import com.hnuit.skilio.server.web.user.pojo.dto.TeachDTO;
import com.hnuit.skilio.server.web.user.pojo.vo.*;
import com.hnuit.skilio.server.web.user.service.SkillCourseDomainService;
import com.hnuit.skilio.server.web.user.service.SkillcoinRecordsDomainService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import java.util.List;

/**
 * 课程控制器，处理与课程相关的HTTP请求
 */
@Slf4j
@Tag(name = "网页端技能课程管理", description = "网页端技能课程相关接口")
@RestController("webSkillCourseController")
@RequestMapping("/course/course")
public class SkillCourseController {

    /**
     * 注入课程领域服务实例，用于调用课程相关的业务逻辑
     */
    @Resource
    private SkillCourseDomainService skillCourseDomainService;


    /**
     * 获取推荐课程列表
     *
     * @param type          课程类型，0表示想学，1表示想教
     * @param categoryId    分类ID，可选参数
     * @param searchKeyword 搜索关键字，用于模糊匹配课程名和用户名，可选参数
     * @return 包含推荐课程列表的通用结果对象
     */
    @Operation(summary = "类型，分类，关键字查找", description = "根据类型，分类，关键字进行查找")
    @GetMapping("/recommended")
    public Result<List<CourseWithUserVO>> getRecommendedCourses(
            @RequestParam Integer type,
            @RequestParam Long categoryId,
            @RequestParam(required = false) String searchKeyword // 添加搜索关键字参数
    ) {
        log.info("筛选的类型为：{}，分类ID为：{}，搜索关键字为：{}",
                type == 0 ? "想学" : "想教",
                categoryId,
                searchKeyword);

        // 检查课程类型是否合法，只能是0或1
        if (type != 0 && type != 1) {
            // 若不合法，返回错误结果并附带错误信息
            return Result.error("课程类型必须是0(想学)或1(想教)");
        }

        // 调用课程服务获取推荐课程列表，传入type、categoryId和searchKeyword
        List<CourseWithUserVO> courses = skillCourseDomainService.getRecommendedCourses(type, categoryId, searchKeyword);

        // 返回包含推荐课程列表的成功结果
        return Result.success(courses);
    }

    /**
     * 课程详情查询
     *
     * @param courseId
     * @return
     */
    @Operation(summary = "获取技能详细信息", description = "根据课程id进行技能详细信息获取包括用户基本信息")
    @GetMapping("/details/{courseId}")
    public Result<CourseDetailsVO> getSkillDetail(@PathVariable Long courseId) {
        CourseDetailsVO courseDetailsVO = skillCourseDomainService.getSkillDetail(courseId);
        return Result.success(courseDetailsVO);
    }

    /**
     * 获取推荐课程列表
     *
     * @param type     课程类型，0表示想学，1表示想教
     * @param pageSize 返回数量
     */
    @GetMapping("/related")
    public Result<List<CourseWithUserVO>> getRelatedByType(
            @RequestParam Integer type,
            @RequestParam Integer pageSize) {
        List<CourseWithUserVO> courses = skillCourseDomainService.getRelatedByType(type, pageSize);
        return Result.success(courses);
    }

    /**
     * 发布"我能教"技能
     *
     * @param teachDTO 教授技能DTO对象
     * @return 操作结果
     */
    @Operation(summary = "发布教授技能", description = "发布一个新的教授技能课程")
    @PostMapping("/publish/teach")
    public Result<Void> publishTeachSkill(@RequestBody TeachDTO teachDTO) {
        log.info("发布教授技能课程: {}", teachDTO);
        skillCourseDomainService.publishTeachSkill(teachDTO);
        return Result.success();
    }

    /**
     * 发布"想学习"技能
     *
     * @param learnDTO 学习需求DTO对象
     * @return 操作结果
     */
    @Operation(summary = "发布学习需求", description = "发布一个新的学习需求")
    @PostMapping("/publish/learn")
    public Result<Void> publishLearnSkill(@RequestBody LearnDTO learnDTO) {
        log.info("发布学习需求: {}", learnDTO);
        skillCourseDomainService.publishLearnSkill(learnDTO);
        return Result.success();
    }

    /**
     * 根据用户id查询想教的课程
     *
     * @return
     */
    @Operation(summary = "查询想教的课程", description = "根据用户id查询想教的课程")
    @GetMapping("/myTeaching")
    public Result<List<TeachingCoursesVO>> getTeachingCoursesById() {
        List<TeachingCoursesVO> teachingCoursesById = skillCourseDomainService.getTeachingCoursesById();
        return Result.success(teachingCoursesById);
    }

    /**
     * 根据用户id查询想学的课程
     *
     * @return
     */
    @Operation(summary = "查询想学的课程", description = "根据用户id查询想学的课程")
    @GetMapping("/myLearning")
    public Result<List<LeaningCoursesVO>> getLeaningCoursesById() {
        List<LeaningCoursesVO> leaningCoursesById = skillCourseDomainService.getLeaningCoursesByCategoryId();
        return Result.success(leaningCoursesById);
    }

}
package com.hnuit.skilio.server.web.user.controller;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.user.pojo.vo.CourseWithUserVO;
import com.hnuit.skilio.server.web.user.service.SkillCourseDomainService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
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
    @GetMapping("/recommended")
    public Result<List<CourseWithUserVO>> getRecommendedCourses(
            @RequestParam Integer type,
            @RequestParam(required = false) Integer categoryId, // 修改为可选参数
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
        List<CourseWithUserVO> courses = skillCourseDomainService.getRecommendedCourses(type, categoryId,
                searchKeyword);
        // 返回包含推荐课程列表的成功结果
        return Result.success(courses);
    }
}
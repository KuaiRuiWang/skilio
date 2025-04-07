package com.hnuit.skilio.server.web.user.controller;

// 导入通用结果类，用于封装接口返回结果
import com.hnuit.skilio.common.result.Result;
// 导入包含课程和用户信息的视图对象类
import com.hnuit.skilio.server.web.user.pojo.vo.CourseWithUserVO;
// 导入课程领域服务接口
import com.hnuit.skilio.server.web.user.service.SkillCourseDomainService;
// 导入Spring MVC的GetMapping注解，用于处理HTTP GET请求
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.GetMapping;
// 导入Spring MVC的RequestMapping注解，用于映射请求路径
import org.springframework.web.bind.annotation.RequestMapping;
// 导入Spring MVC的RequestParam注解，用于获取请求参数
import org.springframework.web.bind.annotation.RequestParam;
// 导入Spring MVC的RestController注解，用于标记该类为RESTful风格的控制器
import org.springframework.web.bind.annotation.RestController;

// 导入Java的资源注入注解
import javax.annotation.Resource;
// 导入Java的List接口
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
     * @param type 课程类型，0表示想学，1表示想教
     * @return 包含推荐课程列表的通用结果对象
     */
    @GetMapping("/recommended")
    public Result<List<CourseWithUserVO>> getRecommendedCourses(@RequestParam Integer type) {

        log.info("筛选的类型为：{}", type == 0 ?"想学":"想教");

        // 检查课程类型是否合法，只能是0或1
        if (type != 0 && type != 1) {
            // 若不合法，返回错误结果并附带错误信息
            return Result.error("课程类型必须是0(想学)或1(想教)");
        }

        // 调用课程服务获取推荐课程列表
        List<CourseWithUserVO> courses = skillCourseDomainService.getRecommendedCourses(type);
        // 返回包含推荐课程列表的成功结果
        return Result.success(courses);
    }
}
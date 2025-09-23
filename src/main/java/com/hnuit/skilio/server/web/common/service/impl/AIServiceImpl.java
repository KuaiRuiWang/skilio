package com.hnuit.skilio.server.web.common.service.impl;

import com.hnuit.skilio.common.utils.HttpClientUtil;
import com.hnuit.skilio.common.utils.TongYiAIChatUtil;
import com.hnuit.skilio.server.infra.basic.service.ISkillCategoriesService;
import com.hnuit.skilio.server.infra.basic.service.ISkillCoursesService;
import com.hnuit.skilio.server.infra.basic.service.IUserService;
import com.hnuit.skilio.server.web.common.pojo.dto.AssessCourseDTO;
import com.hnuit.skilio.server.web.common.pojo.dto.RetouchDescriptionDTO;
import com.hnuit.skilio.server.web.common.service.AIService;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.AIRequestDTO;
import com.hnuit.skilio.server.infra.basic.entity.SkillCategories;
import com.hnuit.skilio.server.infra.basic.entity.SkillCourses;
import com.hnuit.skilio.server.infra.basic.entity.User;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;
import java.io.IOException;

@Service
public class AIServiceImpl implements AIService {

    @Value("${skilio.tong-yi.key}")
    private String apiKey;

    private String defaultSystemPrompt = "你是skilio学习助手痰液，你可以提供专业的学习技能上的答疑";
    private String defaultRetouchPrompt = "你是skilio技能交换平台的课程描述润色助手,请你帮用户的课程描述进行润色";
    private String defaultAssessSystemPrompt = "你是skilio平台的课程评估助手。请根据提供的课程信息，对其进行全面评估，包括优点、潜在缺点以及对于学习者有什么收益。";

    @Override
    public String getMessage(AIRequestDTO aiRequestDTO) throws TongYiAIChatUtil.AIResponseException, IOException {
        String message = TongYiAIChatUtil.chat(
                apiKey,
                aiRequestDTO.getModel(),
                defaultSystemPrompt,
                aiRequestDTO.getUserInput()
        );
        return message;
    }

    @Override
    public String retouchDescription(RetouchDescriptionDTO retouchDescriptionDTO) throws TongYiAIChatUtil.AIResponseException, IOException {

        String message = "课程名字是:" + retouchDescriptionDTO.getCourseName()
                + "课程的分类是:" + retouchDescriptionDTO.getCategoryName()
                + "课程的描述是:" + retouchDescriptionDTO.getDescription()
                + "润色后的课程描述是:";

        return TongYiAIChatUtil.chat(
                apiKey,
                "qwen-plus",
                defaultRetouchPrompt,
                message
        );
    }

    @Resource
    private ISkillCoursesService skillCoursesService;

    @Resource
    private ISkillCategoriesService skillCategoriesService;

    @Resource
    private IUserService userService;

    @Override
    public String assessCourse(Long courseId) throws TongYiAIChatUtil.AIResponseException, IOException {

        SkillCourses course = skillCoursesService.getById(courseId);
        if (course == null) {
            // Consider throwing a specific exception or returning an error message
            return "错误：未找到ID为 " + courseId + " 的课程。";
        }

        SkillCategories category = skillCategoriesService.getById(course.getCategoryId());
        String categoryName = (category != null) ? category.getCategoryName() : "未知分类";

        User instructor = userService.getById(course.getUserId());
        String instructorName = (instructor != null) ? instructor.getName() : "未知讲师"; // Assuming User has getUsername()

        String userPrompt = String.format(
                "请评估以下课程:\n课程名称: %s\n课程分类: %s\n讲师: %s\n课程描述: %s\n请提供详细的评估结果，包括优点、潜在缺点和对学习者的收益:",
                course.getCourseName(),
                categoryName,
                instructorName,
                course.getDescription()
        );

        return TongYiAIChatUtil.chat(
                apiKey,
                "qwen-plus", // Or another suitable model
                defaultAssessSystemPrompt,
                userPrompt
        );
    }
}

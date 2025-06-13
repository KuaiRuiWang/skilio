package com.hnuit.YOUR_JWT_SECRETaiagent.tools.registration;

import com.hnuit.YOUR_JWT_SECRETaiagent.tools.*;
import org.springframework.ai.tool.ToolCallback;
import org.springframework.ai.tool.ToolCallbacks;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 *  工具集中注册
 */
@Configuration
public class SkilioToolRegistration {


    private final SkillCoursesQueryTool skillCoursesQueryTool;

    public SkilioToolRegistration(SkillCoursesQueryTool skillCoursesQueryTool) {
        this.skillCoursesQueryTool = skillCoursesQueryTool;
    }

    @Bean
    public ToolCallback[] YOUR_JWT_SECRETTool() {
        TerminateTool terminateTool = new TerminateTool();
        return ToolCallbacks.from(
                terminateTool,
                skillCoursesQueryTool
        );
    }
}

package com.hnuit.skilio.server.web.common.service;

import com.hnuit.skilio.common.utils.TongYiAIChatUtil;
import com.hnuit.skilio.server.web.common.pojo.dto.AssessCourseDTO;
import com.hnuit.skilio.server.web.common.pojo.dto.RetouchDescriptionDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.AIRequestDTO;

import java.io.IOException;

public interface AIService {
    String getMessage(AIRequestDTO aiRequestDTO) throws TongYiAIChatUtil.AIResponseException, IOException;

    String retouchDescription(RetouchDescriptionDTO retouchDescriptionDTO) throws TongYiAIChatUtil.AIResponseException, IOException;

    String assessCourse(Long courseId) throws TongYiAIChatUtil.AIResponseException, IOException;
}

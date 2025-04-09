package com.hnuit.skilio.server.web.wxUser.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.common.utils.BeanCopyUtils;
import com.hnuit.skilio.server.infra.basic.entity.ChatSessions;
import com.hnuit.skilio.server.infra.basic.entity.SkillCourses;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.infra.basic.service.IChatSessionsService;
import com.hnuit.skilio.server.infra.basic.service.ISkillCoursesService;
import com.hnuit.skilio.server.infra.basic.service.IUserService;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.ChatLastMessageVO;
import com.hnuit.skilio.server.web.wxUser.service.ChatDomainService;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;
import java.util.ArrayList;
import java.util.List;

@Service("wxChatDomainServiceImpl")
public class ChatDomainServiceImpl implements ChatDomainService {


    @Resource
    private IChatSessionsService chatSessionsService;

    @Resource
    private IUserService userService;

    @Resource
    private ISkillCoursesService skillCoursesService;

    @Override
    public List<ChatLastMessageVO> getChatSessionsList() {
        Long useId = BaseContext.getCurrentId();
        List<ChatSessions> chatSessionsList = chatSessionsService.list(
                new QueryWrapper<ChatSessions>()
                        .eq("user_buy_id", useId).or()
                        .eq("user_sell_id",useId));
        List<ChatLastMessageVO> chatLastMessageVOS = new ArrayList<>();
        for (ChatSessions chatSessions : chatSessionsList) {
            ChatLastMessageVO chatLastMessageVO = new ChatLastMessageVO();
            if (chatSessions.getUserBuyId().equals(useId)){
                chatLastMessageVO.setToUserId(chatSessions.getUserSellId());
                User user = userService.getById(chatSessions.getUserSellId());
                chatLastMessageVO.setToUserAvatarUrl(user.getAvatarUrl());
                chatLastMessageVO.setToUserName(user.getName());
            }
            if (chatSessions.getUserSellId().equals(useId)){
                chatLastMessageVO.setToUserId(chatSessions.getUserBuyId());
                User user = userService.getById(chatSessions.getUserBuyId());
                chatLastMessageVO.setToUserAvatarUrl(user.getAvatarUrl());
                chatLastMessageVO.setToUserName(user.getName());
            }
            SkillCourses courses = skillCoursesService.getById(chatSessions.getCourseId());
            chatLastMessageVO.setCourseName(courses.getCourseName());
            chatLastMessageVO.setLastMessage(chatSessions.getLastMessage());
            chatLastMessageVO.setUpdateTime(chatSessions.getUpdateTime());
            chatLastMessageVO.setUnReadCount(chatSessions.getUnreadCount());
            chatLastMessageVOS.add(chatLastMessageVO);
            chatLastMessageVO.setCourseId(chatSessions.getCourseId());
            chatLastMessageVO.setId(chatSessions.getId());
        }
        return chatLastMessageVOS;
    }
}

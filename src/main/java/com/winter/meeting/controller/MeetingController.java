package com.winter.meeting.controller;

import cn.hutool.core.util.ObjectUtil;
import com.winter.common.pojo.Response;
import com.winter.common.pojo.ServiceException;
import com.winter.common.pojo.UserToken;
import com.winter.meeting.pojo.MeetingCreateForm;
import com.winter.meeting.pojo.MeetingCreateVO;
import com.winter.meeting.pojo.MeetingJoinForm;
import com.winter.socket.pojo.MeetingInfo;
import com.winter.socket.pojo.MeetingMember;
import com.winter.socket.pojo.MeetingToken;
import com.winter.utils.JWTUtil;
import com.winter.utils.MeetingUtil;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;
import java.util.List;

@RestController
@Slf4j
@RequestMapping("/meeting")
public class MeetingController {
    @Autowired(required = false)
    private HttpServletRequest request;

    @GetMapping("/members")
    public Response<List<MeetingMember>> getMeetingMembers(@RequestParam String meetingId) {
        MeetingInfo meeting = MeetingUtil.getMeeting(meetingId);
        if (meeting == null) {
            return Response.failed("会议不存在");
        }
        List<MeetingMember> memberList = meeting.getMemberList();
        return Response.success(memberList);
    }

    /**
     * 创建会议
     *
     * @param form
     * @return
     * @throws ServiceException
     */
    @PostMapping("/create")
    public Response<MeetingCreateVO> create(@RequestBody MeetingCreateForm form) throws ServiceException {
        UserToken userToken = (UserToken) request.getAttribute("user");
        String title = form.getTitle();
        String password = form.getPassword();
        String code = MeetingUtil.generateMeetingCode();
        Long userId = userToken.getId();

        MeetingInfo meeting = new MeetingInfo();
        meeting.setAdminId(userId).setCode(code).setPassword(password).setTitle(title);

        MeetingUtil.addMeeting(meeting);

        MeetingToken meetingToken = new MeetingToken();
        meetingToken.setMeetingId(code).setMeetingTile(title).setMeetingAdminId(userId).setUserId(userId);
        String ticket = JWTUtil.sign(meetingToken);
        MeetingCreateVO result = new MeetingCreateVO();
        result.setMeetingId(code).setTicket(ticket);
        return Response.success(result);
    }

    /**
     * 加入会议
     *
     * @param form
     * @return
     */
    @PostMapping("/join")
    public Response join(@Validated @RequestBody MeetingJoinForm form) {
        String password = form.getPassword();
        String meetingId = form.getMeetingId();
        MeetingInfo meeting = MeetingUtil.getMeeting(meetingId);
        if (meeting == null) {
            return Response.failed("会议不存在");
        }
        Long adminId = meeting.getAdminId();
        String token = request.getHeader("Authorization");
        String _password = meeting.getPassword();
        boolean auth;
        boolean hasToken = token != null;
        Long currentUserId = null;
        String title = meeting.getTitle();
        if (hasToken) {
            auth = JWTUtil.verify(token);
            if (auth) {
                // 如果是会议发起人
                UserToken user = (UserToken) JWTUtil.getPayload(token, UserToken.class);
                currentUserId = user.getId();
                MeetingToken meetingToken = new MeetingToken();
                meetingToken.setMeetingId(meetingId).setMeetingTile(title).setMeetingAdminId(adminId).setUserId(currentUserId);
                String ticket = JWTUtil.sign(meetingToken);
                if (adminId.equals(currentUserId)) {
                    return Response.success(ticket);
                }
                if (_password == null) {
                    // 该会议没有密码
                    return Response.success();
                }
                if (ObjectUtil.isEmpty(password)) {
                    // 用户没有输入密码，不下发密钥，进入会议时让管理员确认
                    return Response.success();
                }
                if (_password.equals(password)) {
                    return Response.success(ticket);
                } else {
                    return Response.failed("密码有误");
                }
            }
        }
        // 用户没有登录进入会议
        if (_password == null) {
            // 该会议没有密码
            return Response.success();
        }
        if (_password.equals(password)) {
            // 密码正确，签发一个密钥
            MeetingToken meetingToken = new MeetingToken();
            meetingToken.setMeetingId(meetingId).setMeetingTile(title).setMeetingAdminId(adminId);
            String ticket = JWTUtil.sign(meetingToken);
            return Response.success(ticket);
        } else {
            // 密码不正确
            return Response.failed("密码有误");
        }
    }
}

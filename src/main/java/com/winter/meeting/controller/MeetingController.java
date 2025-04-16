package com.winter.meeting.controller;

import cn.hutool.core.util.ObjectUtil;
import cn.hutool.json.JSONObject;
import com.alibaba.fastjson.serializer.SerializerFeature;
import com.winter.common.pojo.Response;
import com.winter.common.pojo.ServiceException;
import com.winter.common.pojo.UserToken;
import com.winter.infra.basic.entity.Orders;
import com.winter.infra.basic.service.IOrdersService;
import com.winter.meeting.pojo.MeetingCreateForm;
import com.winter.meeting.pojo.MeetingCreateVO;
import com.winter.meeting.pojo.MeetingJoinForm;
import com.winter.socket.pojo.MeetingInfo;
import com.winter.socket.pojo.MeetingMember;
import com.winter.socket.pojo.MeetingToken;
import com.winter.utils.JWTUtil;
import com.winter.utils.MeetingUtil;
import com.winter.utils.MqUtil;
import com.winter.utils.PasswordEncryption;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import javax.servlet.http.HttpServletRequest;
import java.util.List;

/**
 * 会议管理控制器
 * 提供会议创建、加入和会议成员查询等功能的REST API接口
 * 处理会议相关的HTTP请求，包括创建会议、加入会议和获取会议成员列表
 */
@RestController
@Slf4j
@RequestMapping("/meeting")
public class MeetingController {
    /**
     * HTTP请求对象，用于获取请求头中的认证信息
     */
    @Autowired(required = false)
    private HttpServletRequest request;

    @Value("${skilio.video-key}")
    private String videoKey;

    @Resource
    private IOrdersService ordersService;
    /**
     * 获取会议成员列表
     * 根据会议ID查询当前会议中的所有成员
     *
     * @param meetingId 会议唯一标识
     * @return 会议成员列表，如果会议不存在则返回错误信息
     */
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
     * 创建新会议
     * 根据提供的会议信息创建一个新的会议，并生成会议ID和访问令牌
     *
     * @param form 创建会议表单，包含会议标题和可选的会议密码
     * @return 创建成功的会议信息，包含会议ID和访问令牌
     * @throws ServiceException 如果创建过程中发生错误
     */
    @PostMapping("/create")
    public Response<MeetingCreateVO> create(@RequestBody MeetingCreateForm form) throws ServiceException {
        // 从请求中获取用户信息
        UserToken userToken = (UserToken) request.getAttribute("user");
        log.info("创建会议用户Token信息：{}", userToken);
        String title = form.getTitle();
        String password = form.getPassword();
        log.info("创建会议密码：{}", password);
        try {
            String decrypt = PasswordEncryption.decrypt(password, videoKey);
            Orders order = ordersService.getById(decrypt);
            if(order == null){
                return  Response.failed("密匙不存在");
            }
            Long userId = userToken.getId();
            if(!order.getUserSellId().equals(userId)){
                return Response.failed("会议创建人与订单创建人不同"+order.getUserSellId()+"-"+userId);
            }
            // 生成唯一的会议代码
            String code = MeetingUtil.generateMeetingCode();
            JSONObject json = new JSONObject();
            json.set("type", "meetingCode");
            json.set("code", code);
            String jsonString = json.toJSONString(1);
            log.info("创建会议发送消息：{}", jsonString);
            MqUtil.sendToSkilioVideo(jsonString);

            // 创建会议对象并设置基本信息
            MeetingInfo meeting = new MeetingInfo();
            meeting.setAdminId(userId).setCode(code).setPassword(password).setTitle(title);
            log.info("创建会议会议信息：{}", meeting);

            // 将会议添加到会议管理器
            MeetingUtil.addMeeting(meeting);
            // 创建会议令牌并签名
            MeetingToken meetingToken = new MeetingToken();
            meetingToken.setMeetingId(code).setMeetingTile(title).setMeetingAdminId(userId).setUserId(userId);
            String ticket = JWTUtil.sign(meetingToken);
            // 构建返回结果
            MeetingCreateVO result = new MeetingCreateVO();
            result.setMeetingId(code).setTicket(ticket);
            return Response.success(result);
        }catch (Exception e){
            log.error("创建会议异常：{}", e.getMessage());
            return Response.failed("密匙格式不正确");
        }
    }

    /**
     * 加入已存在的会议
     * 验证会议ID和密码，颁发访问令牌
     *
     * @param form 加入会议表单，包含会议ID和可选的会议密码
     * @return 加入结果，成功则返回访问令牌，失败则返回错误信息
     */
    @PostMapping("/join")
    public Response join(@Validated @RequestBody MeetingJoinForm form) {
        String password = form.getPassword();
        String meetingId = form.getMeetingId();
        
        // 验证会议是否存在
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
        
        // 处理用户已登录的情况
        if (hasToken) {
            auth = JWTUtil.verify(token);
            if (auth) {
                // 获取用户信息
                UserToken user = (UserToken) JWTUtil.getPayload(token, UserToken.class);
                currentUserId = user.getId();
                
                // 创建会议令牌
                MeetingToken meetingToken = new MeetingToken();
                meetingToken.setMeetingId(meetingId).setMeetingTile(title).setMeetingAdminId(adminId).setUserId(currentUserId);
                String ticket = JWTUtil.sign(meetingToken);
                
                // 如果是会议创建者，直接允许加入
                if (adminId.equals(currentUserId)) {
                    return Response.success(ticket);
                }
                
                // 如果会议没有密码保护
                if (_password == null) {
                    // 该会议没有密码
                    return Response.success();
                }
                
                // 如果用户未提供密码
                if (ObjectUtil.isEmpty(password)) {
                    // 用户没有输入密码，不下发密钥，进入会议时让管理员确认
                    return Response.success();
                }
                
                // 验证密码
                if (_password.equals(password)) {
                    return Response.success(ticket);
                } else {
                    return Response.failed("密码有误");
                }
            }
        }
        
        // 处理用户未登录的情况
        // 用户没有登录进入会议
        if (_password == null) {
            // 该会议没有密码
            return Response.success();
        }
        
        // 验证会议密码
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

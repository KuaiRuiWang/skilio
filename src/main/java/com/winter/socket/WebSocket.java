package com.winter.socket;

import cn.hutool.core.util.IdUtil;
import cn.hutool.core.util.ObjectUtil;
import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONObject;
import com.winter.common.pojo.UserToken;
import com.winter.socket.pojo.MeetingInfo;
import com.winter.socket.pojo.MeetingMember;
import com.winter.socket.pojo.*;
import com.winter.utils.JWTUtil;
import com.winter.utils.MeetingUtil;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import javax.websocket.*;
import javax.websocket.server.PathParam;
import javax.websocket.server.ServerEndpoint;
import java.io.IOException;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

/**
 * WebSocket服务
 * 处理WebRTC信令服务器功能，管理视频会议的建立、加入和实时通信
 * 负责处理客户端连接、会议管理、信令交换（包括offer、answer和candidate）等功能
 */
@ServerEndpoint("/websocket/{appId}")
@Slf4j
@Component
public class WebSocket {
    /** 应用ID，用于标识连接 */
    private String appId;
    /** 当前连接所在的会议ID */
    private String meetingId;
    /** 当前WebSocket会话的唯一ID */
    private String uuid;
    /** 当前登录用户ID，默认为-1表示未登录 */
    private Long loginUserId = -1L;
    /** 会话池，存储所有活跃的WebSocket会话 */
    private static final ConcurrentHashMap<String, Session> sessionPool = new ConcurrentHashMap<>();

    /**
     * WebSocket连接建立时调用的方法
     * 生成唯一会话ID，并将会话添加到会话池中
     * 
     * @param session WebSocket会话
     * @param appId 应用ID，通过URL路径参数传入
     */
    @OnOpen
    public void onOpen(Session session, @PathParam(value = "appId") String appId) {
        try {
            this.appId = appId;
            this.uuid = IdUtil.simpleUUID();
            sessionPool.put(uuid, session);
            log.debug("【websocket消息】有新的连接，总数为:" + sessionPool.size());
            JSONObject result = new JSONObject();
            result.put("code", MessageType.CONNECT_SUCCESS);
            result.put("data", uuid);
            this.sendMessage(this.uuid, result.toJSONString());
        } catch (Exception e) {
            e.printStackTrace();
            log.error(e.getMessage());
        }
    }

    /**
     * WebSocket连接关闭时调用的方法
     * 从会话池中移除当前会话，并处理用户挂断逻辑
     * 
     * @param session WebSocket会话
     * @param closeReason 关闭原因
     */
    @OnClose
    public void onClose(Session session, CloseReason closeReason) {
        try {
            if (this.uuid != null) {
                sessionPool.remove(this.uuid);
                this.onHangup();
                log.debug("【websocket消息】连接断开，总数为:" + sessionPool.size());
            }
        } catch (Exception e) {
            e.printStackTrace();
            log.error(e.getMessage());
        }
    }

    /**
     * 接收客户端消息的方法
     * 根据消息类型分发到对应的处理方法
     * 
     * @param message 客户端发送的消息
     * @param session WebSocket会话
     */
    @OnMessage
    public void onMessage(String message, Session session) {
        log.debug("【websocket消息】收到客户端消息:" + message);
        if (ObjectUtil.isEmpty(message)) {
            return;
        }
        JSONObject input = JSON.parseObject(message);
        MessageType code;
        try {
            code = Enum.valueOf(MessageType.class, input.getString("code"));
        } catch (Exception e) {
            e.printStackTrace();
            return;
        }
        JSONObject body = input.getJSONObject("data");
        if (MessageType.PING.equals(code)) {
            this.onPing();
        } else if (MessageType.OFFER.equals(code)) {
            this.onOffer(body);
        } else if (MessageType.ANSWER.equals(code)) {
            this.onAnswer(body);
        } else if (MessageType.CANDIDATE.equals(code)) {
            this.onCandidate(body);
        } else if (MessageType.JOIN.equals(code)) {
            this.onJoin(body);
        } else if (MessageType.JOIN_REJECT.equals(code)) {
           this.onJoinReject(body);
        } else if (MessageType.JOIN_RESOLVE.equals(code)) {
            this.onJoinResolve(body);
        } else if (MessageType.ENTER.equals(code)) {
            this.onEnter(body);
        } else if (MessageType.HANGUP.equals(code)) {
            this.onHangup();
        }
    }

    /**
     * 处理客户端心跳请求
     * 回复PONG消息以维持连接
     */
    private void onPing(){
        // 心跳
        Message response = new Message();
        BaseMessage result = new BaseMessage();
        response.setData(result).setCode(MessageType.PONG);
        result.setMessage("success");
        this.sendMessage(this.uuid, JSON.toJSONString(response));
    }

    /**
     * 处理WebRTC的Offer消息
     * 接收客户端发送的Offer并转发给目标客户端
     * 
     * @param body 包含Offer信息的消息体
     */
    private void onOffer(JSONObject body){
        // 接收offer
        OfferMessage data = JSON.toJavaObject(body, OfferMessage.class);
        String targetId = data.getTargetId();
        // 传递offer
        Message response = new Message();
        data.setFromId(this.uuid);
        response.setCode(MessageType.OFFER).setData(data);
        this.sendMessage(targetId, JSON.toJSONString(response));
    }

    /**
     * 处理WebRTC的Answer消息
     * 接收客户端发送的Answer并转发给目标客户端
     * 
     * @param body 包含Answer信息的消息体
     */
    private void onAnswer(JSONObject body){
        // 接收answer
        AnswerMessage data = JSON.toJavaObject(body, AnswerMessage.class);
        String targetId = data.getTargetId();
        // 传递answer
        Message response = new Message();
        data.setFromId(this.uuid);
        response.setCode(MessageType.ANSWER).setData(data);
        this.sendMessage(targetId, JSON.toJSONString(response));
    }

    /**
     * 处理WebRTC的Candidate消息
     * 接收客户端发送的Candidate并转发给目标客户端
     * 
     * @param body 包含Candidate信息的消息体
     */
    private void onCandidate(JSONObject body){
        // 接收candidate
        CandidateMessage data = JSON.toJavaObject(body, CandidateMessage.class);
        String targetId = data.getTargetId();
        // 传递candidate
        Message response = new Message();
        data.setFromId(this.uuid);
        response.setCode(MessageType.CANDIDATE).setData(data);
        this.sendMessage(targetId, JSON.toJSONString(response));
    }

    /**
     * 处理用户申请加入会议的消息
     * 验证会议ID、用户身份和权限
     * 
     * @param body 包含加入会议请求信息的消息体
     */
    private void onJoin(JSONObject body){
        // 加入会议
        JoinMessage data = JSON.toJavaObject(body, JoinMessage.class);
        String meetingId = data.getMeetingId();
        MeetingInfo meeting = MeetingUtil.getMeeting(meetingId);
        Message response = new Message();
        if (meeting == null) {
            BaseMessage result = new BaseMessage();
            result.setMessage("会议不存在，请核对会议ID！").setMeetingId(meetingId);
            response.setCode(MessageType.JOIN_REJECT).setData(result);
            this.sendMessage(this.uuid, JSON.toJSONString(response));
            return;
        }
        this.meetingId = meetingId;
        String ticket = data.getTicket();
        String token = data.getToken();
        if(token != null) {
            boolean auth = JWTUtil.verify(token);
            if(auth) {
                UserToken userToken = (UserToken) JWTUtil.getPayload(token, UserToken.class);
                this.loginUserId = userToken.getId();
            }
        }
        Long meetingAdminId = meeting.getAdminId();
        if(meetingAdminId.equals(this.loginUserId)) {
            // 会议管理员不校验ticket，直接进入
            BaseMessage result = new BaseMessage();
            result.setFromId(this.uuid).setMeetingId(meetingId);
            response.setCode(MessageType.JOIN_RESOLVE).setData(result);
            boolean ticketValid = JWTUtil.verify(ticket);
            // 如果会议管理员没有会议ticket，下发一个新的
            if(!ticketValid) {
                MeetingToken meetingToken = new MeetingToken();
                meetingToken.setMeetingId(meetingId);
                String $ticket = JWTUtil.sign(meetingToken);
                result.setTicket($ticket);
            }
            this.sendMessage(this.uuid, JSON.toJSONString(response));
            return;
        }
        if (ticket != null) {
            boolean auth = JWTUtil.verify(ticket);
            BaseMessage result = new BaseMessage();
            if (auth) {
                // 校验成功，告诉用户准备进入会议
                result.setFromId(this.uuid).setMeetingId(meetingId);
                response.setCode(MessageType.JOIN_RESOLVE).setData(result);
                this.sendMessage(this.uuid, JSON.toJSONString(response));
                return;
            } else {
//                result.setMessage("会议密钥已过期").setMeetingId(meetingId);
//                response.setCode(MessageType.JOIN_REJECT).setData(result);
                // 当会议密钥过期时让管理员审批
            }
        }
        String adminUuid = meeting.getAdminUuid();
        if (adminUuid == null) {
            // 会议创建人不在线，回复参会人员
            BaseMessage result = new BaseMessage();
            result.setMessage("会议发起人离线").setMeetingId(meetingId);
            response.setCode(MessageType.JOIN_REJECT).setData(result);
            this.sendMessage(this.uuid, JSON.toJSONString(response));
            return;
        }
        Session createMemberSession = sessionPool.get(adminUuid);
        if (createMemberSession == null) {
            // 会议创建人不在线，回复参会人员
            BaseMessage result = new BaseMessage();
            result.setMessage("会议发起人离线").setMeetingId(meetingId);
            response.setCode(MessageType.JOIN_REJECT).setData(result);
            this.sendMessage(this.uuid, JSON.toJSONString(response));
        } else {
            // 给会议发起人下发确认消息
            JoinConfirmMessage result = new JoinConfirmMessage();
            String fromName = data.getName();
            String fromAvatar = data.getAvatar();
            result.setFromName(fromName).setFromAvatar(fromAvatar).setFromId(this.uuid).setMeetingId(meetingId);
            response.setCode(MessageType.JOIN_CONFIRM).setData(result);
            this.sendMessage(adminUuid, JSON.toJSONString(response));
        }
    }

    /**
     * 拒绝进入会议
     * @param body
     */
    private void onJoinReject(JSONObject body){
        // 会议发起人拒绝或长时间未通过，回复参会人员
        BaseMessage data = JSON.toJavaObject(body, BaseMessage.class);
        Message response = new Message();
        data.setFromId(this.uuid).setMessage("会议发起人拒绝了您的请求！");
        response.setCode(MessageType.JOIN_REJECT).setData(data);
        String targetId = data.getTargetId();
        this.sendMessage(targetId, JSON.toJSONString(response));
    }

    /**
     * 同意进入会议
     * @param body
     */
    private void onJoinResolve(JSONObject body){
        BaseMessage data = JSON.toJavaObject(body, BaseMessage.class);
        MeetingToken meetingToken = new MeetingToken();
        String targetId = data.getTargetId();
        String meetingId = data.getMeetingId();
        meetingToken.setMeetingId(meetingId);
        String ticket = JWTUtil.sign(meetingToken);
        Message response = new Message();
        BaseMessage result = new BaseMessage();
        response.setCode(MessageType.JOIN_RESOLVE).setData(result);
        result.setFromId(this.uuid).setMeetingId(meetingId).setTicket(ticket);
        this.sendMessage(targetId, JSON.toJSONString(response));
    }

    /**
     * 进入会议
     * @param body
     */
    private void onEnter(JSONObject body){
        JoinMessage data = JSON.toJavaObject(body, JoinMessage.class);
        String meetingId = data.getMeetingId();
        String ticket = data.getTicket();
        boolean auth = JWTUtil.verify(ticket);
        if (!auth) {
            Message response = new Message();
            BaseMessage result = new BaseMessage();
            result.setMessage("会议密钥已过期").setMeetingId(meetingId);
            response.setCode(MessageType.JOIN_REJECT).setData(result);
            this.sendMessage(this.uuid, JSON.toJSONString(response));
            return;
        }
        MeetingInfo meeting = MeetingUtil.getMeeting(meetingId);
        if (meeting == null) {
            Message response = new Message();
            BaseMessage result = new BaseMessage();
            result.setMessage("会议不存在").setMeetingId(meetingId);
            response.setCode(MessageType.JOIN_REJECT).setData(result);
            this.sendMessage(this.uuid, JSON.toJSONString(response));
            return;
        }
        Long adminId = meeting.getAdminId();
        if (adminId.equals(this.loginUserId)) {
            // 管理员进入会议
            meeting.setAdminUuid(this.uuid);
        }
        List<MeetingMember> memberList = meeting.getMemberList();
        MeetingMember member = new MeetingMember();
        String name = data.getName();
        String avatar = data.getAvatar();
        member.setId(null).setUuid(this.uuid).setName(data.getName()).setAvatar(data.getAvatar());
        log.debug(memberList.toString());
        boolean exists = memberList.stream().anyMatch(m -> this.uuid.equals(m.getUuid()));
        if (!exists) {
            memberList.add(member);
        }
        // 通知会议成员
        Message response = new Message();
        JoinMessage result = new JoinMessage();
        response.setCode(MessageType.ENTER).setData(result);
        result.setName(name).setAvatar(avatar).setFromId(this.uuid).setMeetingId(meetingId);
        String jsonRes = JSON.toJSONString(response);
        for (MeetingMember item : memberList) {
            String memberUuid = item.getUuid();
            if (this.uuid.equals(memberUuid)) {
                continue;
            }
            if (memberUuid == null) {
                continue;
            }
            this.sendMessage(memberUuid, jsonRes);
        }
    }


    /**
     * 挂断
     */
    private void onHangup() {
        MeetingInfo meeting = MeetingUtil.getMeeting(this.meetingId);
        if (meeting == null) {
            return;
        }
        List<MeetingMember> memberList = meeting.getMemberList();
        // 通知会议成员
        Message response = new Message();
        BaseMessage result = new BaseMessage();
        response.setCode(MessageType.HANGUP).setData(result);
        result.setFromId(this.uuid).setMeetingId(this.meetingId);
        String jsonRes = JSON.toJSONString(response);
        int len = memberList.size();
        int index = -1;
        for (int i = 0; i < len; i++) {
            MeetingMember member = memberList.get(i);
            String memberUuid = member.getUuid();
            if (this.uuid.equals(memberUuid)) {
                index = i;
                continue;
            }
            this.sendMessage(memberUuid, jsonRes);
        }
        if (index != -1) {
            memberList.remove(index);
        }
//        if (memberList.size() == 0) {
//            // 会议成员全部离开，移除会议
//            if (!"000000000".equals(this.meetingId)) {
//                MeetingUtil.removeMeeting(this.meetingId);
//            }
//        }
        Message successRes = new Message();
        successRes.setCode(MessageType.HANGUP_SUCCESS);
        this.sendMessage(this.uuid, JSON.toJSONString(successRes));
    }

    /**
     * 发送错误时的处理
     */
    @OnError
    public void onError(Session session, Throwable error) {
        log.info("用户错误,原因:" + error.getMessage());
        error.printStackTrace();
    }

    // 此为单点消息
    public void sendMessage(String uuid, String message) {
        Session session = sessionPool.get(uuid);
        if (session == null) {
            return;
        }
        if (!session.isOpen()) {
            return;
        }
        synchronized(session) {
            try {
                log.info("【websocket消息】:" + message);
                session.getBasicRemote().sendText(message);
            } catch (IOException e) {
                log.error(e.getMessage());
            }
        }
    }
}

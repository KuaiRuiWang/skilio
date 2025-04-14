package com.winter;

import cn.hutool.log.dialect.slf4j.Slf4jLog;
import com.winter.common.pojo.PortType;
import com.winter.common.pojo.UserToken;
import com.winter.socket.pojo.MeetingToken;
import com.winter.utils.JWTUtil;


public class AdminTest {
    Slf4jLog log = new Slf4jLog("test");

    public static void main(String args[]) {
//        MeetingToken meeting = new MeetingToken();
//        meeting.setMeetingId("000000000");
//        String token = JWTUtil.sign(meeting);
//        MeetingToken meeting2 = (MeetingToken) JWTUtil.getPayload(token, MeetingToken.class);
//        System.out.println(meeting2.toString());
//        UserToken userToken = new UserToken();
//        userToken.setId(1);
//        userToken.setPort(PortType.WEB);
//        userToken.setName("admin");
//        String token = JWTUtil.sign(userToken);
//        System.out.println(token);
        String token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJib2R5Ijoie1wiaWRcIjoxLFwibmFtZVwiOlwiYWRtaW5cIixcInBvcnRcIjpcIkg1XCJ9IiwiZXhwIjoxNzMwNDM1MjA5fQ.Zdm2uhlzxAlIitP7qEy_1oJ4bp3NEO2D_UPzhzFsMCw";
        UserToken d = (UserToken) JWTUtil.getPayload(token, UserToken.class);
        System.out.println(d.toString());
    }
}

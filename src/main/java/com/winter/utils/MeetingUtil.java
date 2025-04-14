package com.winter.utils;

import com.winter.common.pojo.ServiceException;
import com.winter.socket.pojo.MeetingInfo;

import java.util.HashMap;

/**
 * 存储会议列表，这部分开发者可用redis替代
 */
public class MeetingUtil {
    // 所有的会议
    private static final HashMap<String, MeetingInfo> caches = new HashMap<>();
    private static int total = 0;

    static {
        MeetingInfo meeting = new MeetingInfo();
        String meetingId = "000000000";
        meeting.setCode(meetingId).setAdminId(1L);
        caches.put(meetingId, meeting);
    }

    // 生成会议编号
    public static synchronized String generateMeetingCode() throws ServiceException {
        String deviceId = "001";
        MeetingUtil.total++;
        String code = total + "";
        int len = code.length();
        if (6 - len < 0) {
            throw new ServiceException("会议数量超限制");
        }
        String t = new String(new char[6 - len]).replace("\0", "0");
        return deviceId + t + code;
    }

    public static MeetingInfo getMeeting(String meetingId) {
        return caches.get(meetingId);
    }

    public static void addMeeting(MeetingInfo meeting) {
        String meetingId = meeting.getCode();
        caches.put(meetingId, meeting);
    }

    public static void removeMeeting(String meetingId) {
        caches.remove(meetingId);
    }
}

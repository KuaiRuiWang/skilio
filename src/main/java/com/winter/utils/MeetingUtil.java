package com.winter.utils;

import com.winter.common.pojo.ServiceException;
import com.winter.socket.pojo.MeetingInfo;

import java.util.HashMap;

/**
 * 会议管理工具类
 * 提供会议的创建、查询、添加和删除功能
 * 使用内存中的HashMap存储会议信息，在生产环境中可替换为Redis等分布式缓存
 */
public class MeetingUtil {
    /** 会议缓存，以会议ID为键，存储所有活跃的会议 */
    private static final HashMap<String, MeetingInfo> caches = new HashMap<>();
    /** 会议计数器，用于生成唯一的会议编号 */
    private static int total = 0;

    /**
     * 静态初始化块，创建一个默认会议
     * 在应用启动时就添加一个固定ID的会议
     */
    static {
        MeetingInfo meeting = new MeetingInfo();
        String meetingId = "000000000";
        meeting.setCode(meetingId).setAdminId(1L);
        caches.put(meetingId, meeting);
    }

    /**
     * 生成唯一的会议编号
     * 使用设备ID前缀和递增的计数器组合生成会议编号
     * 
     * @return 格式化的会议编号，9位数字
     * @throws ServiceException 当会议数量超过限制时抛出异常
     */
    public static synchronized String generateMeetingCode() throws ServiceException {
        String deviceId = "001";  // 设备ID前缀
        MeetingUtil.total++;
        String code = total + "";
        int len = code.length();
        if (6 - len < 0) {
            throw new ServiceException("会议数量超限制");
        }
        // 补齐前导零，保证编号总长度为9位
        String t = new String(new char[6 - len]).replace("\0", "0");
        return deviceId + t + code;
    }

    /**
     * 根据会议ID获取会议信息
     *
     * @param meetingId 会议唯一标识
     * @return 会议信息对象，如果不存在返回null
     */
    public static MeetingInfo getMeeting(String meetingId) {
        return caches.get(meetingId);
    }

    /**
     * 添加新的会议到缓存
     *
     * @param meeting 会议信息对象
     */
    public static void addMeeting(MeetingInfo meeting) {
        String meetingId = meeting.getCode();
        caches.put(meetingId, meeting);
    }

    /**
     * 从缓存中移除会议
     * 当会议结束或无效时调用
     *
     * @param meetingId 要移除的会议ID
     */
    public static void removeMeeting(String meetingId) {
        caches.remove(meetingId);
    }
}

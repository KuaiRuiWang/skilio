package com.winter.socket.pojo;

import lombok.Data;
import lombok.experimental.Accessors;

import java.util.ArrayList;
import java.util.List;

/**
 * 会议信息实体类
 * 存储会议的核心信息，包括会议ID、标题、密码、创建者和成员列表
 * 用于在会议系统中跟踪和管理会议状态
 */
@Data
@Accessors(chain = true)
public class MeetingInfo {
    /** 会议唯一标识符，9位数字编码 */
    private String code;
    
    /** 会议标题，显示给用户的会议名称 */
    private String title;
    
    /** 
     * 会议访问密码
     * 为null时表示无密码，任何人可加入
     */
    private String password;
    
    /** 会议创建者/管理员的用户ID */
    private Long adminId;
    
    /** 
     * 会议创建者的WebSocket连接ID
     * 用于向创建者发送会议控制消息
     */
    private String adminUuid;
    
    /** 
     * 会议成员列表
     * 记录所有加入会议的用户信息
     */
    private List<MeetingMember> memberList = new ArrayList<>();
}

package com.winter.socket.pojo;

import lombok.Data;
import lombok.experimental.Accessors;

/**
 * WebSocket基础消息类
 * 作为所有WebSocket消息类型的父类，定义通用属性
 * 提供消息的源、目标、会议ID等基本信息
 */
@Data
@Accessors(chain = true)
public class BaseMessage {
    /** 消息目标客户端的唯一标识，指定接收者 */
    protected String targetId;
    
    /** 消息发送者的唯一标识，标明消息来源 */
    protected String fromId;
    
    /** 相关会议的唯一标识，用于确定消息所属的会议 */
    protected String meetingId;
    
    /** 文本消息内容，用于传递简单的文本信息或错误消息 */
    protected String message;
    
    /** 
     * 会议票据，用来校验数据合法性
     * 包含JWT令牌，用于会议权限验证
     */
    protected String ticket;
}

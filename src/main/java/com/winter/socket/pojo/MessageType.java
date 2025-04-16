package com.winter.socket.pojo;

/**
 * WebSocket消息类型枚举
 * 定义了WebSocket通信中使用的所有消息类型
 * 用于标识不同类型的信令和控制消息
 */
public enum MessageType {
    /** 连接成功响应，通知客户端WebSocket连接已建立 */
    CONNECT_SUCCESS("CONNECT_SUCCESS", "连接成功"),
    
    /** 心跳请求，客户端发送以保持连接活跃 */
    PING("PING","心跳请求"),
    
    /** 心跳响应，服务端回应心跳请求 */
    PONG("PONG", "心跳回应"),
    
    /** WebRTC Offer信令，包含媒体能力和连接参数 */
    OFFER("OFFER","WebRTC连接请求"),
    
    /** WebRTC Answer信令，响应Offer信令 */
    ANSWER("ANSWER", "WebRTC连接响应"),
    
    /** WebRTC Candidate信令，交换ICE候选项 */
    CANDIDATE("CANDIDATE","ICE候选信息"),
    
    /** 确认加入会议请求，发送给会议创建者 */
    JOIN_CONFIRM("JOIN_CONFIRM", "加入会议确认"),
    
    /** 申请加入会议，用户请求加入指定会议 */
    JOIN("JOIN","申请进入会议"),
    
    /** 同意加入会议，创建者允许用户加入会议 */
    JOIN_RESOLVE("JOIN_RESOLVE","发起人同意加入群聊"),
    
    /** 拒绝加入会议，创建者拒绝或未响应加入请求 */
    JOIN_REJECT("JOIN_REJECT", "发起人未响应或拒绝"),
    
    /** 进入会议，通知其他成员有新用户加入 */
    ENTER("ENTER", "进入会议"),
    
    /** 挂断通知，用户离开会议 */
    HANGUP("HANGUP", "挂断"),
    
    /** 挂断成功响应，确认用户已成功离开会议 */
    HANGUP_SUCCESS("HANGUP_RESPONSE", "挂断成功");

    /** 消息类型标识符 */
    private final String type;
    
    /** 消息类型描述 */
    private final String msg;

    /**
     * 构造方法
     * 
     * @param type 消息类型标识符
     * @param msg 消息类型描述
     */
    MessageType(String type, String msg){
        this.type = type;
        this.msg = msg;
    }
}

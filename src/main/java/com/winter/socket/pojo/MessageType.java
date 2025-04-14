package com.winter.socket.pojo;

public enum MessageType {
    CONNECT_SUCCESS("CONNECT_SUCCESS", ""),
    PING("PING",""),
    PONG("PONG", "心跳回应"),
    OFFER("OFFER",""),
    ANSWER("ANSWER", ""),
    CANDIDATE("CANDIDATE",""),
    JOIN_CONFIRM("JOIN_CONFIRM", "加入会议确认"),
    JOIN("JOIN","申请进入会议"),
    JOIN_RESOLVE("JOIN_RESOLVE","发起人同意加入群聊"),
    JOIN_REJECT("JOIN_REJECT", "发起人未响应或拒绝"),
    ENTER("ENTER", "进入会议"),
    HANGUP("HANGUP", "挂断"),
    HANGUP_SUCCESS("HANGUP_RESPONSE", "挂断成功");

    private final String type;
    private final String msg;

    MessageType(String type, String msg){
        this.type = type;
        this.msg = msg;
    }
}

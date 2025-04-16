package com.winter.socket.pojo;

import lombok.Data;
import lombok.experimental.Accessors;

/**
 * WebRTC Offer消息类
 * 用于传递WebRTC连接建立过程中的SDP Offer信息
 * 客户端发起WebRTC连接时，将SDP Offer发送给对方
 */
@Data
@Accessors(chain = true)
public class OfferMessage extends BaseMessage {
    /** 包含SDP描述信息的对象 */
    private Description description;

    /**
     * SDP描述信息内部类
     * 包含WebRTC会话描述协议(SDP)的详细信息
     */
    @Data
    public static class Description {
        /** SDP内容，描述媒体能力和连接参数 */
        private String sdp;
        /** SDP类型，对于Offer消息固定为"offer" */
        private String type;
    }
}

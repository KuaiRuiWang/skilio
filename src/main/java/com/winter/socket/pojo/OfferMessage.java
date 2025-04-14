package com.winter.socket.pojo;

import lombok.Data;
import lombok.experimental.Accessors;

@Data
@Accessors(chain = true)
public class OfferMessage extends BaseMessage {
    private Description description;

    @Data
    public static class Description {
        private String sdp;
        private String type;
    }
}

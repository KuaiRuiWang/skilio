package com.winter.socket.pojo;

import lombok.Data;
import lombok.experimental.Accessors;

@Data
@Accessors(chain = true)
public class AnswerMessage extends BaseMessage {
    private OfferMessage.Description description;

    @Data
    public static class Description {
        private String sdp;
        private String type;
    }
}

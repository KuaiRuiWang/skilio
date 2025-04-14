package com.winter.socket.pojo;

import lombok.Data;
import lombok.experimental.Accessors;

@Data
@Accessors(chain = true)
public class CandidateMessage extends BaseMessage {
    private Candidate candidate;

    @Data
    public static class Candidate{
        private String candidate;
        private Integer sdpMLineIndex;
        private String sdpMid;
        private String usernameFragment;
    }
}

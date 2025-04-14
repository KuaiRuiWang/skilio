package com.winter.socket.pojo;

import lombok.Data;
import lombok.experimental.Accessors;

@Data
@Accessors(chain = true)
public class MeetingMember {
    private Integer id;
    private String uuid;
    private String name;
    private String avatar;
}

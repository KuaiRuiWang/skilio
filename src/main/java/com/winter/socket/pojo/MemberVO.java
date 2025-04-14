package com.winter.socket.pojo;

import lombok.Data;
import lombok.experimental.Accessors;

@Data
@Accessors(chain = true)
public class MemberVO {
    private String name;
    private String avatar;
}

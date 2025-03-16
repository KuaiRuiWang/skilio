package com.hnuit.skilio.server.web.wxUser.pojo.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@JsonInclude(JsonInclude.Include.NON_EMPTY) // 忽略空字符串和null值
public class UserInfoDTO {
    private String name;
    private String sex;
    private String phone;
    private String email;
    private String avatar;
}

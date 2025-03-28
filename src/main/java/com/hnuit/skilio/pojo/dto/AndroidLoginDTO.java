package com.hnuit.skilio.pojo.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
@Schema(description = "安卓端登录参数")
public class AndroidLoginDTO {
    
    @Schema(description = "用户名")
    private String username;
    
    @Schema(description = "密码")
    private String password;
} 
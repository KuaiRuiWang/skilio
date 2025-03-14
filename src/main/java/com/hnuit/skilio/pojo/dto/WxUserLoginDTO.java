package com.hnuit.skilio.pojo.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

import java.io.Serializable;

/**
 * C端用户登录
 */
@Data
public class WxUserLoginDTO implements Serializable {

    @Schema(description = "微信登录code")
    private String code;

}

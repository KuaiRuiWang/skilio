package com.hnuit.skilio.pojo.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WxUserLoginVO implements Serializable {

    @Schema(description = "用户id")
    private Long id;

    @Schema(description = "用户openid")
    private String openid;

    @Schema(description = "用户token")
    private String token;

}

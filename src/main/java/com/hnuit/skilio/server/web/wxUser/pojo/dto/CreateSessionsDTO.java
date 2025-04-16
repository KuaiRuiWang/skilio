package com.hnuit.skilio.server.web.wxUser.pojo.dto;

import lombok.Data;

@Data
public class CreateSessionsDTO {

    // 对方ID
    private  Long toUserId;

    // 关联课程
    private  Long courseId;

    // 订单ID
    private  Long ordersId;

    // 客户留言消息
    private  String message;

}

package com.hnuit.skilio.server.infra.basic.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.baomidou.mybatisplus.annotation.IdType;
import java.time.LocalDateTime;
import com.baomidou.mybatisplus.annotation.TableId;
import java.io.Serializable;

import lombok.Builder;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.Accessors;

/**
 * <p>
 * 聊天会话主表
 * </p>
 *
 * @author author
 * @since 2025-04-04
 */
@Data
@Builder
@EqualsAndHashCode(callSuper = false)
@Accessors(chain = true)
@TableName("chat_sessions")
public class ChatSessions implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 会话ID
     */
    private Long id;

    /**
     * 关联订单ID
     */
    private Long ordersId;


    /**
     * 关联课程ID
     */
    private Long courseId;

    /**
     * 买方用户ID
     */
    private Long userBuyId;

    /**
     * 卖方用户ID
     */
    private Long userSellId;

    /**
     * 最后消息内容
     */
    private String lastMessage;



    /**
     * 最后更新时间
     */
    private LocalDateTime updateTime;

    /**
     * 全量对话记录
     */
    private String chatHistory;


}

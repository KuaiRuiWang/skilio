package com.hnuit.skilio.server.infra.basic.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import java.io.Serializable;
import java.time.LocalDateTime;

import lombok.Builder;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.Accessors;

/**
 * <p>
 * 未读消息暂存表
 * </p>
 *
 * @author author
 * @since 2025-04-09
 */
@Data
@EqualsAndHashCode(callSuper = false)
@Accessors(chain = true)
@TableName("chat_message")
@Builder
public class ChatMessage implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 主键
     */
    private Long id;

    /**
     * 会话的ID
     */
    private Long sessionId;

    /**
     * 发送方id
     */
    private Long userId;

    /**
     * 接收方id
     */
    private Long toUserId;

    /**
     * 发送的消息
     */
    private String message;

    /**
     * 创建时间
     */
    private LocalDateTime createTime;

}

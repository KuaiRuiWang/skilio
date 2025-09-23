package com.hnuit.skilio.server.infra.basic.entity;

import com.baomidou.mybatisplus.annotation.*;

import java.time.LocalDateTime;
import java.io.Serializable;

import lombok.Builder;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.Accessors;

/**
 * <p>
 * 用户AI对话记录表
 * </p>
 *
 * @author wkr
 * @since 2025-09-23
 */
@Data
@EqualsAndHashCode(callSuper = false)
@Accessors(chain = true)
@TableName("ai_chat_history")
@Builder
public class AiChatHistory implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 用户历史对话ID

     */
    @TableId(value = "id", type = IdType.ASSIGN_ID)
    private Long id;

    /**
     * 对话ID
     */
    @TableField(value = "conversation_id")
    private String conversationId;

    /**
     * 用户ID
     */
    @TableField(value = "user_id")
    private Long userId;

    /**
     * 最后一次对话内容
     */
    @TableField(value = "last_content")
    private String lastContent;

    /**
     * 创建时间
     */
    private LocalDateTime createTime;

    /**
     * 修改时间
     */
    private LocalDateTime updateTime;


    /**
     * 逻辑删除
     */
    @TableLogic
    private Boolean isDelete;


}

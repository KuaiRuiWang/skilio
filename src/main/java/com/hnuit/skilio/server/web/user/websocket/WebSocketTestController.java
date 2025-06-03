package com.hnuit.skilio.server.web.user.websocket;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

/**
 * Web端WebSocket功能测试控制器
 */
@RestController("userWebSocketTestController")
@RequestMapping("/api/web/websocket-test")
public class WebSocketTestController {

    @Autowired
    private WebSocketServer webSocketServer;

    /**
     * 向特定用户发送消息
     *
     * @param userId  接收消息的用户ID
     * @param message 消息内容
     * @return 结果信息
     */
    @PostMapping("/send/{userId}")
    public String sendToUser(@PathVariable("userId") String userId, @RequestParam("message") String message) {
        try {
            webSocketServer.sendOneMessage(userId, message);
            return "消息已发送给用户: " + userId;
        } catch (Exception e) {
            return "发送消息出错: " + e.getMessage();
        }
    }

    /**
     * 向多个用户发送消息
     *
     * @param userIds 接收消息的用户ID数组
     * @param message 消息内容
     * @return 结果信息
     */
    @PostMapping("/send-multiple")
    public String sendToMultipleUsers(@RequestParam("userIds") String[] userIds, @RequestParam("message") String message) {
        try {
            webSocketServer.sendMoreMessage(userIds, message);
            return "消息已发送给 " + userIds.length + " 位用户";
        } catch (Exception e) {
            return "发送消息出错: " + e.getMessage();
        }
    }

    /**
     * 向所有已连接的用户广播消息
     *
     * @param message 消息内容
     * @return 结果信息
     */
    @PostMapping("/broadcast")
    public String broadcastMessage(@RequestParam("message") String message) {
        try {
            webSocketServer.sendAllMessage(message);
            return "消息已广播给所有用户";
        } catch (Exception e) {
            return "广播消息出错: " + e.getMessage();
        }
    }
} 
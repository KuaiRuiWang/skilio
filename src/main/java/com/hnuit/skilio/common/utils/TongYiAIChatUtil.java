package com.hnuit.skilio.common.utils;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;

public class TongYiAIChatUtil {
    private static final String API_URL = "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions";
    private static final int HTTP_OK = 200;

    // 请求参数结构
    public static class ChatRequest {
        public String model;
        public Message[] messages;

        public ChatRequest(String model, Message[] messages) {
            this.model = model;
            this.messages = messages;
        }
    }

    public static class Message {
        public String role;
        public String content;

        public Message(String role, String content) {
            this.role = role;
            this.content = content;
        }
    }

    /**
     * 调用AI对话接口
     * @param apiKey 阿里云API Key
     * @param model 大模型名称（如qwen-plus）
     * @param systemPrompt 系统提示语
     * @param userInput 用户输入
     * @return AI生成的回复内容
     * @throws IOException 网络通信异常
     * @throws AIResponseException API响应异常
     */
    public static String chat(String apiKey, String model, String systemPrompt, String userInput)
            throws IOException, AIResponseException {

        // 构建请求结构
        ChatRequest request = new ChatRequest(
                model,
                new Message[] {
                        new Message("system", systemPrompt),
                        new Message("user", userInput)
                }
        );

        HttpURLConnection connection = null;
        try {
            connection = createConnection(apiKey);
            sendRequest(connection, JSON.toJSONBytes(request));
            return parseResponse(connection);
        } finally {
            if (connection != null) {
                connection.disconnect();
            }
        }
    }

    private static HttpURLConnection createConnection(String apiKey) throws IOException {
        URL url = new URL(API_URL);
        HttpURLConnection conn = (HttpURLConnection) url.openConnection();
        conn.setRequestMethod("POST");
        conn.setRequestProperty("Content-Type", "application/json");
        conn.setRequestProperty("Authorization", "Bearer " + apiKey);
        conn.setDoOutput(true);
        conn.setConnectTimeout(5000);  // 5秒连接超时
        conn.setReadTimeout(15000);    // 15秒读取超时
        return conn;
    }

    private static void sendRequest(HttpURLConnection conn, byte[] payload) throws IOException {
        try (OutputStream os = conn.getOutputStream()) {
            os.write(payload);
            os.flush();
        }
    }

    private static String parseResponse(HttpURLConnection conn) throws IOException, AIResponseException {
        int code = conn.getResponseCode();
        if (code != HTTP_OK) {
            throw new AIResponseException("API请求失败，HTTP状态码：" + code);
        }

        try (BufferedReader br = new BufferedReader(
                new InputStreamReader(conn.getInputStream(), StandardCharsets.UTF_8))) {

            StringBuilder response = new StringBuilder();
            String line;
            while ((line = br.readLine()) != null) {
                response.append(line);
            }

            return extractContent(response.toString());
        }
    }

    private static String extractContent(String json) throws AIResponseException {
        JSONObject response = JSON.parseObject(json);

        // 校验响应结构
        if (!response.containsKey("choices")) {
            throw new AIResponseException("无效的API响应结构，缺少choices字段");
        }

        JSONArray choices = response.getJSONArray("choices");
        if (choices.isEmpty()) {
            throw new AIResponseException("API响应中无有效选项");
        }

        JSONObject firstChoice = choices.getJSONObject(0);
        JSONObject message = firstChoice.getJSONObject("message");
        if (message == null || !message.containsKey("content")) {
            throw new AIResponseException("消息内容字段缺失");
        }

        return message.getString("content");
    }

    public static class AIResponseException extends Exception {
        public AIResponseException(String message) {
            super(message);
        }
    }
}
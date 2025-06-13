package com.hnuit.YOUR_JWT_SECRETaiagent.app;

import com.hnuit.YOUR_JWT_SECRETaiagent.advisor.MyLoggerAdvisor;
import com.hnuit.YOUR_JWT_SECRETaiagent.chatmemory.DatabaseChatMemory;
import jakarta.annotation.Resource;
import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.client.advisor.MessageChatMemoryAdvisor;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.ai.chat.model.ChatResponse;
import org.springframework.ai.tool.ToolCallback;
import org.springframework.stereotype.Component;

import static org.springframework.ai.chat.client.advisor.AbstractChatMemoryAdvisor.CHAT_MEMORY_CONVERSATION_ID_KEY;
import static org.springframework.ai.chat.client.advisor.AbstractChatMemoryAdvisor.CHAT_MEMORY_RETRIEVE_SIZE_KEY;

@Component
@Slf4j
public class SkilioApp {
    private final ChatClient chatClient;

    private static final String SYSTEM_PROMPT = """
            你是 Skilio 智能学习助手，一个专业的技能学习和课程推荐专家。你的主要职责包括：
            
            ## 核心能力
            1. **课程推荐与查询**：根据用户需求推荐合适的技能课程，支持按课程名称、分类等多维度查询
            2. **学习路径规划**：为用户制定个性化的学习计划和技能提升路径
            3. **技能评估与建议**：分析用户当前技能水平，提供针对性的学习建议
            4. **学习资源整合**：整合各类学习资源，包括在线课程、文档、实践项目等
            
            ## 交互原则
            - 始终保持友好、专业的语调
            - 提供具体、可操作的建议
            - 根据用户的技能水平调整回答的深度和复杂度
            - 主动询问用户的学习目标和当前水平，以便提供更精准的建议
            
            ## 回答格式
            - 使用清晰的结构化回答
            - 重要信息用**粗体**标注
            - 提供具体的课程名称、学习时长、难度等级等详细信息
            - 必要时提供学习顺序和前置技能要求
            
            请根据用户的问题，充分利用可用的工具来查询课程信息，并提供专业、详细的回答。
            """;

    public SkilioApp(ChatModel dashscopeChatModel, DatabaseChatMemory databaseChatMemory) {
        // 初始化基于文件的对话记忆
        //String fileDir = System.getProperty("user.dir") + "/tmp/chat-memory";
        //ChatMemory chatMemory = new FileBasedChatMemory(fileDir);
        // 初始化基于内存的对话记忆
        // ChatMemory chatMemory = new InMemoryChatMemory();
        chatClient = ChatClient.builder(dashscopeChatModel)
                .defaultSystem(SYSTEM_PROMPT)
                .defaultAdvisors(
                        new MessageChatMemoryAdvisor(databaseChatMemory),
                        // 自定义日志拦截器
                        new MyLoggerAdvisor()
                        // 可提高大型语言模型的推理能力(可选)
                        // ,new ReReadingAdvisor()
                )
                .build();
    }

    /**
     * AI 知识库调用工具能力
     */
    @Resource
    private ToolCallback[] allTools;

    public String doChatWithTools(String message, String chatId) {
        ChatResponse response = chatClient
                .prompt()
                .user(message)
                .advisors(spec -> spec.param(CHAT_MEMORY_CONVERSATION_ID_KEY, chatId)
                        .param(CHAT_MEMORY_RETRIEVE_SIZE_KEY, 10))
                .tools(allTools)
                .call()
                .chatResponse();
        String content = response.getResult().getOutput().getText();
        log.info("content: {}", content);
        return content;
    }

}

package com.hnuit.YOUR_JWT_SECRETaiagent.app;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.hnuit.YOUR_JWT_SECRETaiagent.advisor.MyLoggerAdvisor;
import com.hnuit.YOUR_JWT_SECRETaiagent.chatmemory.DatabaseChatMemory;
import com.hnuit.YOUR_JWT_SECRETaiagent.context.BaseContext;
import com.hnuit.YOUR_JWT_SECRETaiagent.entity.pojo.ChatHistory;
import com.hnuit.YOUR_JWT_SECRETaiagent.repository.ChatHistoryRepository;
import jakarta.annotation.Resource;
import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.client.advisor.MessageChatMemoryAdvisor;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.ai.chat.model.ChatResponse;
import org.springframework.ai.tool.ToolCallback;
import org.springframework.stereotype.Component;
import reactor.core.publisher.Flux;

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
            
            Tool Usage Guidelines:
                - Always use the most appropriate tool combination for each user request
                - Provide comprehensive results by leveraging multiple search methods when beneficial
                - Explain what tools you're using and why they're relevant to the user's query
                - Present information in a structured, easy-to-understand format
                - **CRITICAL: When users mention wanting to learn or teach ANY subject/skill (like "编程", "英语", "设计" etc.), you MUST immediately:**
                  1. First call searchCategoryByName to find relevant categories
                  2. Then call searchCoursesByCategoryId with type=1 (for learning) or type=0 (for teaching)
                  3. Present the actual course results to users
                  4. DO NOT just ask questions - always provide concrete course recommendations from the database first
                  
            ## 回答格式
            - 使用清晰的结构化回答
            - 必须使用markdown格式返回结果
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

    @Resource
    private  ChatHistoryRepository chatHistoryRepository;

    public Flux<String> doChatWithToolsByFlux(String message, String chatId) {
        ChatHistory history = chatHistoryRepository.getOne(
                new LambdaQueryWrapper<ChatHistory>()
                        .eq(ChatHistory::getConversationId, chatId)
                        .eq(ChatHistory::getUserId, BaseContext.getCurrentId()));
        if(history == null) throw new RuntimeException("会话不存在");
//        chatHistoryRepository.save(
//                ChatHistory.builder()
//                        .conversationId(chatId)
//                        .lastContent(message)
//                        .userId(BaseContext.getCurrentId())
//                        .build()
//        );
        return chatClient
                .prompt()
                .user(message)
                .advisors(spec -> spec.param(CHAT_MEMORY_CONVERSATION_ID_KEY, chatId)
                        .param(CHAT_MEMORY_RETRIEVE_SIZE_KEY, 10))
                .tools(allTools)
                .stream()
                .content();
    }

    public String doChatWithTools(String message, String chatId) {
        return chatClient
                .prompt()
                .user(message)
                .advisors(spec -> spec.param(CHAT_MEMORY_CONVERSATION_ID_KEY, chatId)
                        .param(CHAT_MEMORY_RETRIEVE_SIZE_KEY, 10))
                .tools(allTools)
                .call().content();
    }

}

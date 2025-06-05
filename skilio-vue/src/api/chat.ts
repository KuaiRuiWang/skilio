import http from './http'

/**
 * 聊天相关接口和类型定义
 */

// 聊天会话类型定义
export interface ChatSession {
  id: number
  targetId: string
  targetName: string
  targetAvatar: string
  lastMessage: string
  unreadCount: number
  updateTime: string
  time: string
  courseInfo?: {
    courseId: string
    courseName: string
    skillCoins: number
    isTeaching: number
    userId: string
  }
}

// 聊天消息类型定义
export interface ChatMessage {
  id: number
  fromUserId: string
  toUserId: string
  content: string
  createTime: string
  isRead: boolean
}

// 创建会话请求参数
export interface CreateSessionRequest {
  userId: string
  targetId: string
}

// 发送消息请求参数
export interface SendMessageRequest {
  type: string
  fromUserId: string
  toUserId: string
  content: string
  time?: number
}

// API响应通用类型
interface ApiResponse<T> {
  code: number
  msg: string
  data: T
}

/**
 * 获取当前用户的所有聊天会话列表
 * @param userId 当前用户ID
 * @returns Promise<ChatSession[]> 聊天会话列表
 */
export function getChatSessions(userId: string): Promise<ChatSession[]> {
  return http.get<ApiResponse<ChatSession[]>>('/api/chat/sessions', {
    params: { userId }
  })
    .then(response => {
      console.log('获取聊天会话列表成功:', response)
      // 响应拦截器已经处理了数据，response就是我们需要的数据
      return Array.isArray(response) ? response : []
    })
    .catch(error => {
      console.error('获取聊天会话列表失败:', error)
      return []  // 出错时返回空数组而不是抛出异常
    })
}

/**
 * 获取聊天历史记录
 * @param userId 当前用户ID
 * @param targetId 目标用户ID
 * @param page 页码，默认1
 * @param size 每页条数，默认20
 * @returns Promise<{records: ChatMessage[], total: number}> 聊天消息列表和总数
 */
export function getChatHistory(
  userId: string,
  targetId: string,
  page: number = 1,
  size: number = 20
): Promise<{ records: ChatMessage[], total: number }> {
  return http.get<ApiResponse<{ records: ChatMessage[], total: number }>>('/api/chat/history', {
    params: { userId, targetId, page, size }
  })
    .then(response => {
      console.log('获取聊天历史记录成功:', response)
      // 响应拦截器已经处理了数据
      if (response && typeof response === 'object' && 'records' in response && 'total' in response) {
        // 先转为unknown，再转为目标类型
        return response as unknown as { records: ChatMessage[], total: number }
      }
      return { records: [], total: 0 }
    })
    .catch(error => {
      console.error('获取聊天历史记录失败:', error)
      return { records: [], total: 0 }  // 出错时返回空数据而不是抛出异常
    })
}

/**
 * 创建或获取两个用户之间的聊天会话
 * @param createSessionData 创建会话数据
 * @returns Promise<ChatSession> 聊天会话
 */
export function createOrGetChatSession(createSessionData: CreateSessionRequest): Promise<ChatSession> {
  return http.post<ApiResponse<ChatSession>>('/api/chat/session', createSessionData)
    .then(response => {
      console.log('创建或获取聊天会话成功:', response)
      // 响应拦截器已经处理了数据，先转为unknown，再转为目标类型
      return response as unknown as ChatSession
    })
    .catch(error => {
      console.error('创建或获取聊天会话失败:', error)
      throw error
    })
}

/**
 * 发送聊天消息
 * @param messageData 消息数据
 * @returns Promise<void>
 */
export function sendChatMessage(messageData: SendMessageRequest): Promise<void> {
  // 如果没有提供时间，使用当前时间戳
  if (!messageData.time) {
    messageData.time = Date.now()
  }

  return http.post<ApiResponse<void>>('/api/chat/send', messageData)
    .then(response => {
      console.log('发送消息成功:', response)
      return
    })
    .catch(error => {
      console.error('发送消息失败:', error)
      throw error
    })
}

/**
 * 标记指定用户发来的消息为已读
 * @param userId 当前用户ID
 * @param targetId 目标用户ID
 * @returns Promise<void>
 */
export function markMessagesAsRead(userId: string, targetId: string): Promise<void> {
  // 保存已读状态到本地存储
  saveReadStatus(userId, targetId);

  return http.post<ApiResponse<void>>('/api/chat/read', { userId, targetId })
    .then(response => {
      console.log('标记消息已读成功:', response)
      return
    })
    .catch(error => {
      console.error('标记消息已读失败:', error)
      throw error
    })
}

/**
 * 保存会话已读状态到本地存储
 * @param userId 当前用户ID
 * @param targetId 目标用户ID
 */
export function saveReadStatus(userId: string, targetId: string): void {
  try {
    // 读取现有的已读状态
    const readStatusKey = `chat_read_status_${userId}`;
    const existingStatusStr = localStorage.getItem(readStatusKey);
    const readStatus = existingStatusStr ? JSON.parse(existingStatusStr) : {};

    // 更新特定目标用户的已读状态
    readStatus[targetId] = Date.now();

    // 保存回本地存储
    localStorage.setItem(readStatusKey, JSON.stringify(readStatus));
    console.log(`已保存用户${userId}与用户${targetId}的会话已读状态`);
  } catch (error) {
    console.error('保存已读状态失败:', error);
  }
}

/**
 * 检查会话是否已读
 * @param userId 当前用户ID
 * @param targetId 目标用户ID
 * @param lastMessageTime 最后一条消息的时间戳
 * @returns boolean 如果会话已读返回true，否则返回false
 */
export function isSessionRead(userId: string, targetId: string, lastMessageTime?: string): boolean {
  try {
    // 读取已读状态
    const readStatusKey = `chat_read_status_${userId}`;
    const existingStatusStr = localStorage.getItem(readStatusKey);
    if (!existingStatusStr) return false;

    const readStatus = JSON.parse(existingStatusStr);
    const readTimestamp = readStatus[targetId];

    // 如果没有已读时间戳，说明未读
    if (!readTimestamp) return false;

    // 如果提供了最后消息时间，比较时间戳
    if (lastMessageTime) {
      const lastMessageTimestamp = new Date(lastMessageTime).getTime();
      return readTimestamp >= lastMessageTimestamp;
    }

    // 如果没有提供最后消息时间，只要有已读记录就认为已读
    return true;
  } catch (error) {
    console.error('检查已读状态失败:', error);
    return false;
  }
}

/**
 * 获取未读消息总数
 * @param userId 当前用户ID
 * @returns Promise<number> 未读消息数
 */
export function getUnreadMessageCount(userId: string): Promise<number> {
  // 注意：这个接口在后端没有提供，如果需要可以在后端添加
  console.warn('后端未提供获取未读消息总数接口，此方法可能无法正常工作')
  return Promise.resolve(0)
}

/**
 * 根据用户ID获取或创建聊天会话
 * @param targetUserId 目标用户ID
 * @param currentUserId 当前用户ID（可选）
 * @returns Promise<ChatSession> 聊天会话
 */
export function getChatSessionByUserId(targetUserId: string, currentUserId?: string): Promise<ChatSession> {
  // 如果没有提供currentUserId，尝试从localStorage获取
  if (!currentUserId) {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        const userObj = JSON.parse(storedUser)
        currentUserId = userObj.id ? String(userObj.id) : ''
      } catch (e) {
        console.error('解析用户信息失败:', e)
      }
    }
  }

  if (!currentUserId) {
    console.error('创建聊天会话失败: 当前用户ID为空')
    return Promise.reject(new Error('当前用户未登录或无法获取用户信息'))
  }

  if (!targetUserId) {
    console.error('创建聊天会话失败: 目标用户ID为空')
    return Promise.reject(new Error('目标用户ID不能为空'))
  }

  console.log(`尝试创建聊天会话: 当前用户ID=${currentUserId}, 目标用户ID=${targetUserId}`)

  // 调用createOrGetChatSession方法创建或获取会话
  return createOrGetChatSession({
    userId: currentUserId,
    targetId: targetUserId
  }).catch(error => {
    console.error('创建聊天会话失败:', error)
    throw new Error('创建聊天会话失败，请稍后再试')
  })
}

/**
 * 删除聊天会话
 * @param sessionId 会话ID
 * @returns Promise<void>
 */
export function deleteChatSession(sessionId: number): Promise<void> {
  return http.delete<ApiResponse<void>>(`/api/chat/session/${sessionId}`)
    .then(response => {
      console.log('删除聊天会话成功:', response)
      return
    })
    .catch(error => {
      console.error('删除聊天会话失败:', error)
      throw error
    })
}
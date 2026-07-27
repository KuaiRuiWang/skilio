# 兴趣技能交换平台项目介绍 (学习链引擎)

## 1. 项目背景
本项目旨在为大学生和职场新人提供一个创新、互助、低成本的学习与技能提升平台。在这个快节奏的时代，许多人渴望学习新技能，同时也拥有可以分享的专长。

Skilio 通过连接这两者，让用户可以通过教授自己擅长的技能（如 Vue 前端开发、平面设计）来换取学习他人技能（如吉他演奏、摄影技巧）的机会。平台利用智能匹配算法，高效地为用户找到合适的技能交换伙伴，构建一个互利共赢的学习社区。

此项目获得过第十八届中国大学生计算机设计大赛中南地区赛省二等奖：

<p align="center">
<img src="image/奖项.png" style="width:50%; border-radius:8px; box-shadow:0 0 6px #ccc;">
</p>

## 2. 核心功能

本项目基于 UniApp 跨平台框架开发，提供登录注册、首页推荐、技能发布、课程浏览、即时聊天、排行榜及个人中心七大核心功能模块。

### 2.1 登录注册

登录注册界面采用 UniApp 框架开发，页面布局简洁直观。登录页面包含账号输入框、密码输入框和登录按钮，底部提供"注册账号"和"忘记密码"的跳转链接。注册页面包含用户名输入框、密码输入框、确认密码输入框、邮箱输入框、验证码输入框和获取验证码按钮。

![登入注册界面](image/登入注册界面.png)

### 2.2 APP 首页

APP 首页采用下拉刷新和上拉加载更多的交互模式，页面顶部设置搜索栏和 AI 助手入口，中间区域以卡片列表形式展示推荐课程。用户登录后，系统调用推荐算法接口获取个性化推荐课程列表，每张课程卡片展示课程封面图、课程名称、技能币价格和发布者头像等信息。用户点击课程卡片进入课程详情页，详情页展示完整的课程描述、发布者信息、AI 课程分析结果和预约按钮。首页还提供分类浏览入口，用户可以按技能分类筛选课程。

![APP首页界面](image/主页.png)

### 2.3 技能发布

用户可以在这个界面发布自己能教的课程或者想学习的课程。对于技能描述，APP 提供了 AI 帮助用户进行一键润色，暂时拿不定主意的内容用户可以选择保存为草稿。发布页支持选择技能类型（教学/学习）、上传技能封面图片、设置技能价格和详细描述信息。

![技能发布页面](image/发布界面.png)

### 2.4 浏览技能

用户可以在首页、聊天、搜索、个人中心等界面进入课程界面浏览课程信息。课程界面提供了课程名、相关图片、课程描述以及教授方或学习方的简要信息。同时 APP 还提供了 AI 课程智能分析功能，帮助用户更全面地了解课程内容和匹配度。用户通过点击预约按钮完成课程预约。

![浏览技能页面](image/浏览课程页面.png)

### 2.5 即时聊天

当用户预约课程成功后，课程对应的学习者或教学者可以即时收到消息，并且创建一个即时聊天会话。教授方可以跟学习者约定时间并且发起授课邀请，学习者接受邀请后会收到教授方创建的视频会议号，学习者可以通过视频会议号进入视频会议进行线上学习。聊天功能基于 WebSocket 实现，支持文本消息的实时收发。

![用户即时聊天页面](image/聊天页面.png)

### 2.6 排行榜

排行榜页面每隔一小时进行排名刷新，设有教学、学习、技能、技能币四个类别的排行榜，分别展示用户在不同维度的排名情况。通过排行榜机制不断激励用户积极使用 APP，营造良性竞争氛围，提升平台活跃度。

![排行榜页面](image/排行榜.png)

### 2.7 个人中心

用户在个人中心可以编辑自己除用户名、手机号、邮箱以外的基本信息，并对消息通知进行个性化设置。个人中心还能查看用户的钱包余额、成就徽章、钱包变动记录、课程记录，以及跳转至排行榜页面。钱包功能记录用户技能币的获取（教学完成）、消费（学习兑换）及完整流水，方便用户随时掌握自己的虚拟资产状况。

![个人中心页面](image/个人中心.png)

![个人中心-编辑资料](image/个人中心-编辑资料.png)

## 3. 技术架构
总体架构设计图：
![系统架构.drawio.png](image%2F%E7%B3%BB%E7%BB%9F%E6%9E%B6%E6%9E%84.drawio.png)
选择这些技术主要是基于成熟度、社区活跃度、性能以及团队熟悉度等因素的考量。

### 3.1 后端技术栈

| 技术              | 名称与版本                                      | 选用理由与说明                                                                 |
| :---------------- | :---------------------------------------------- | :----------------------------------------------------------------------------- |
| **核心框架**      | Spring Boot 2.6.13                            | 业界主流，快速开发，生态完善，简化配置，易于集成各种组件。                           |
| **数据库**        | MySQL 8.0+                                    | 成熟稳定、广泛使用的开源关系型数据库，满足大部分结构化数据存储需求。                       |
| **ORM 框架**      | MyBatis-Plus 3.5.3.1                          | 在 MyBatis 基础上增强，提供强大的 CRUD 功能和代码生成器，简化开发，同时保留 SQL 灵活性。       |
| **数据库连接池**  | Druid 1.2.21                                  | 阿里巴巴出品，功能强大，提供丰富的监控和扩展功能，性能优异。                             |
| **身份认证**      | JWT (JSON Web Token) - jjwt 0.9.1             | 无状态认证机制，适合分布式系统，服务端无需存储 Session，易于水平扩展。Token 包含用户信息和过期时间。 |
| **API 文档**      | SpringDoc (1.6.14) + Knife4j (4.1.0)          | SpringDoc 遵循 OpenAPI 3 规范，Knife4j 提供更友好的 UI 和增强功能，方便前后端协作与测试。 |
| **文件存储**      | MinIO (8.2.1)                                 | 高性能、兼容 S3 协议的开源对象存储服务，易于部署和扩展，适合存储用户头像、技能展示图片/视频等。     |
| **缓存**          | Redis (Spring Boot Data Redis)                | 高性能 Key-Value 内存数据库，用于缓存热点数据（如用户信息、技能分类、排行榜），提升系统响应速度。     |
| **消息队列**      | RabbitMQ (Spring Boot AMQP)                   | 成熟可靠的消息中间件，基于 AMQP 协议，用于应用解耦（如注册成功后发送欢迎邮件）和异步处理（如批量通知）。 |
| **搜索引擎**      | Elasticsearch 7.15.2 (via Easy-ES 2.0.0)      | 强大的分布式搜索引擎，提供全文搜索、复杂查询、聚合分析能力，用于实现高效的技能和用户搜索。Easy-ES 简化集成。 |
| **实时通信**      | WebSocket (Spring Boot WebSocket)             | 基于 TCP 的全双工通信协议，用于实现站内信、实时通知、在线状态等需要服务端主动推送消息的场景。         |
| **AI 集成**       | 阿里云通义大模型 API (`qwen-plus` 等)             | 国内领先的大模型服务，提供强大的自然语言处理能力，用于赋能智能问答、推荐系统等。                 |
| **JSON 处理**     | FastJSON2 2.0.53                              | 国产高性能 JSON 库，在序列化和反序列化方面有较好的性能表现。                             |
| **分页插件**      | PageHelper 1.4.6                              | MyBatis 的物理分页插件，无侵入式地实现分页查询，简化分页逻辑。                             |
| **工具库**        | Lombok, Apache Commons Lang3                  | Lombok 通过注解减少样板代码，Commons Lang3 提供丰富的工具类，提升开发效率。               |
| **邮件服务**      | Spring Boot Mail                              | Spring Boot 对 JavaMailSender 的封装，简化邮件发送配置和实现。                        |
| **模板引擎**      | Thymeleaf                                     | 功能强大，与 Spring Boot 良好集成，常用于渲染动态 HTML 页面，此处主要用于生成格式化的邮件内容。   |
| **测试框架**      | Spring Boot Test, JUnit, Mockito              | 提供完善的单元测试和集成测试支持，保障代码质量。Mockito 用于模拟依赖对象。                 |


*   **JWT 认证流程**: 用户登录成功后，后端生成包含用户ID、角色等信息的 JWT Token 返回给前端。前端在后续请求的 Header 中携带此 Token (`Authorization: Bearer <token>`)。后端通过 Filter/Interceptor 拦截请求，校验 Token 的有效性（签名、过期时间），解析出用户信息并存入 `ThreadLocal` (如 `BaseContext`)，供后续业务逻辑使用。
*   **Redis 缓存策略**: 主要缓存变化频率不高但读取频繁的数据。例如：
    *   用户基本信息 (Key: `user:{userId}`, Value: User Object)
    *   技能分类树 (Key: `skill:categories`, Value: Category Tree)
    *   热门技能排行榜 (Key: `rank:skill:hot`, Value: Sorted Set)
    采用 Cache-Aside (旁路缓存) 模式，设置合理的过期时间，并通过 `@Cacheable`, `@CacheEvict` 等注解简化操作。
*   **RabbitMQ 消息队列**: 定义不同的交换机 (Exchange) 和队列 (Queue) 处理不同业务。
    *   例如，用户注册成功后，向 `user_event_exchange` (Direct 类型) 发送消息，路由到 `email_notification_queue` 和 `welcome_bonus_queue`，由不同的消费者处理发送邮件和发放技能币的任务。
    *   消息格式通常为 JSON，包含必要的业务数据。
*   **Elasticsearch 搜索**: 主要索引 `User` 和 `Skill` 实体。
    *   索引字段包括用户昵称、技能名称、技能描述、标签、地理位置等。
    *   支持关键词搜索、按分类/标签/评分/距离筛选、按相关度/时间/热度排序。
    *   使用 Easy-ES 提供的 API 进行索引创建、数据同步和查询操作。
*   **WebSocket 通信**: 使用 Stomp 协议的 WebSocket 实现。
    *   用户连接后订阅特定主题 (如 `/user/queue/notifications`, `/topic/chat/{chatId}`)
    *   服务端通过 `@MessageMapping` 处理客户端发送的消息，通过 `SimpMessagingTemplate` 向特定用户或主题推送消息。
    *   常见事件：`NEW_MESSAGE`, `MATCH_FOUND`, `SYSTEM_NOTICE`, `USER_STATUS_UPDATE`。

### 3.2 前端技术栈

#### 3.2.1 基础架构

1. **开发框架**：
   - 使用uni-app作为跨平台开发框架，支持Vue 2.x语法
   - 基于Vue.js组件化开发模式
   - 单文件组件（.vue文件）结构

2. **UI组件**：
   - 使用@dcloudio/uni-ui组件库提供的基础UI组件
   - 自定义组件封装常用UI元素

3. **样式处理**：
   - 使用SCSS/SASS进行样式预处理
   - uni.scss进行全局样式变量定义
   - 组件级作用域样式（scoped）

4. **数据通信**：
   - 网络请求：自定义request.js封装了网络请求功能
   - API模块化：按功能模块拆分API调用
   - WebSocket通信：实现实时消息功能

5. **状态管理**：
   - 使用Vue的响应式数据体系
   - 组件内状态使用ref、reactive等Vue API
   - 跨组件通信使用uni.$emit/$on事件总线

6. **路由导航**：
   - 基于uni-app的页面导航系统
   - pages.json配置页面路由和tabBar
   - 使用uni.navigateTo等API进行页面跳转

7. **本地存储**：
   - 使用uni.setStorageSync/getStorageSync进行本地数据存储
   - 用户token、用户信息等关键数据缓存管理

8. **项目配置**：
   - 统一config配置管理环境变量
   - manifest.json管理小程序配置

#### 3.2.2 前端目录结构

```
skilio-uni-app/
├── api/                   # API接口调用模块
│   ├── achievement.js     # 成就相关API
│   ├── ai.js              # AI助手相关API
│   ├── categories.js      # 分类相关API
│   ├── chat.js            # 聊天消息相关API
│   ├── course.js          # 课程/技能相关API
│   ├── user.js            # 用户相关API
│   └── ...
├── components/            # 公共组件
├── config/                # 配置文件
│   └── index.js           # 环境配置、API地址等
├── pages/                 # 应用页面
│   ├── ai/                # AI助手页面
│   ├── chat/              # 聊天对话页面
│   ├── home/              # 首页
│   ├── item/              # 技能详情页
│   ├── launch/            # 启动/登录页
│   ├── leaderboard/       # 排行榜页面
│   ├── message/           # 消息列表页面
│   ├── profile/           # 个人主页
│   ├── release/           # 发布技能页面
│   ├── search/            # 搜索页面
│   ├── wallet/            # 钱包页面
│   └── ...
├── static/                # 静态资源
│   ├── home/              # 首页相关图标
│   ├── icons/             # 通用图标
│   └── ...
├── utils/                 # 工具函数
│   ├── constants.js       # 常量定义
│   ├── request.js         # 网络请求封装
│   ├── websocket.js       # WebSocket封装
│   └── ...
├── App.vue                # 应用入口组件
├── main.js                # 应用入口JS
├── manifest.json          # 应用配置
├── pages.json             # 页面路由配置
└── uni.scss               # 全局样式变量
```

#### 3.2.3 核心功能实现

1. **用户身份认证**
   - 通过微信登录进行用户认证
   - 使用token进行身份验证和会话管理
   - 在App.vue中进行全局token管理
   - request.js中自动附加token到请求头

2. **网络请求封装**
   - `utils/request.js`封装了基于uni.request的请求方法
   - 支持业务请求与公共请求两种模式
   - 统一的错误处理和响应解析
   - 自动携带身份验证信息

3. **WebSocket实时通信**
   - `utils/websocket.js`实现了基于单例模式的WebSocket客户端
   - 自动重连机制确保通信稳定性
   - 基于事件的消息处理机制
   - 支持断线重连和消息队列

4. **首页推荐系统**
   - 分为"为你推荐"和"热门想学"两个板块
   - 调用`api/course.js`中的`getRecommendedCourses`获取课程数据
   - 支持按分类筛选和关键词搜索
   - 技能卡片组件展示技能详情

5. **消息通信系统**
   - 基于WebSocket的实时消息推送
   - 消息列表页面展示所有聊天会话
   - 一对一聊天界面支持文本消息发送
   - 未读消息提醒和消息状态管理

6. **技能发布与搜索**
   - 发布页支持选择技能类型（教学/学习）
   - 支持上传技能封面图片
   - 设置技能价格和描述信息
   - 搜索功能支持模糊匹配课程名和用户名

7. **排行榜系统**
   - 多种排行榜类型展示
   - 支持教学排行、学习排行等多种维度
   - 用户排名和成就展示 

8. **个人中心**
   - 用户资料管理与展示
   - 已发布技能管理
   - 成就系统记录用户成长

#### 3.2.4 环境配置和开发调试

项目中使用`config/index.js`管理环境变量：

```javascript
// 开发环境
const env = {
  dev: {
    baseUrl: 'http://10.175.22.101:8080',
    wsUrl: 'ws://10.175.22.101:8080'
  },
  prod: {
    baseUrl: 'http://10.175.22.101:8080',
    wsUrl: 'ws://10.175.22.101:8080'
  }
}

// 当前环境
const currentEnv = 'dev'
```

开发流程：
1. **安装依赖**：`npm install`
2. **开发模式启动**：`npm run dev`
3. **HBuilderX中调试**：使用HBuilderX打开项目，运行到小程序模拟器或直接连接手机进行真机调试

#### 3.2.5 页面流程

1. **登录流程**
   - 用户进入应用首先进入登录页面(launch)
   - 通过微信登录授权获取用户信息
   - 登录成功后获取token并存储
   - 登录完成后跳转到主页

2. **主页浏览** → **技能发布** → **消息交流** → **排行榜查看** → **个人中心操作**

#### 3.2.6 部署与发布

1. **小程序发布**
   - 使用HBuilderX打包微信小程序
   - 通过微信开发者工具上传代码
   - 提交审核并发布

2. **多端发布**
   - 根据目标平台选择相应的打包选项
   - 遵循各平台的审核规则
   - 管理不同平台的版本更新

### 3.3 核心功能实现

#### 3.3.1 推荐算法

推荐算法服务是后台最核心的功能之一。推荐服务类 `RecommendService` 通过注入 `SkillCourseMapper`、`UserBehaviorMapper` 等数据访问对象获取用户行为数据和课程数据。算法实现的关键流程如下：

1. **用户画像构建**：通过用户ID查询其创建的课程和浏览历史，提取分类ID集合作为用户兴趣标签；
2. **候选课程召回**：根据兴趣分类查询候选课程，排除用户自身发布和已交互的课程；
3. **相似用户补充**：通过共同浏览记录识别相似用户，获取相似用户发布的课程作为候选补充；
4. **推荐分数计算**：对所有候选课程计算推荐分数（基础分 1.0 + 兴趣匹配 2.0 + 浏览次数 × 0.01），按分数降序排序后截取指定数量返回；
5. **缓存优化**：整个推荐过程通过 Redis 缓存中间结果，避免重复计算，提升响应速度。

![推荐算法流程](image/推荐算法流程图.png)

#### 3.3.2 视频会议多组件架构

Docker 和 RabbitMQ 作为微服务中常用的工具，在分布式系统实现中扮演着重要的角色。多组件架构的主要目的是通过 Docker 根据服务器性能选择性部署组件，实现一定程度的资源隔离和限制。视频组件与宿主环境通过 RabbitMQ 进行通信，做到一定程度上的联动。

系统在架构设计上充分考虑了性能、隔离性与通信效率：

- **差异化部署**：根据服务器资源特点进行组件的差异化部署。后端服务对计算性能要求较高但带宽需求较低，部署在高性能服务器上；视频组件对带宽依赖较大但计算要求相对较低，部署在高带宽环境中，实现资源的最优利用；
- **环境隔离**：通过容器化技术实现环境隔离，将视频通信限制在容器内部，有效避免数据被窃听或拦截，提升了基于 RTC 协议的 P2P 通信的安全性与隐私性；
- **消息通信**：借助 RabbitMQ 作为中间件进行消息通信，利用交换机将宿主环境产生的消息精准投递到对应队列，由各视频组件监听并消费，实现系统各模块之间的高效解耦与可靠通信。

![视频会议多组件架构](image/消息队列与doecke.drawio.png)

#### 3.3.3 AI 服务优先队列设计

系统利用 RabbitMQ 的优先队列机制，对不同等级用户的 AI 服务请求进行差异化处理。所有 AI 相关接口请求（如学习助手、一键润色等）都会被封装为消息发送至消息队列。具体设计如下：

1. **用户等级识别**：后端通过用户请求携带的 token 查询数据库，识别用户等级（普通、高级、至尊），并为消息打上对应的 type 标识；
2. **优先级路由**：交换机根据该标识将消息路由到不同优先级的队列中，高等级用户的请求进入优先级更高的队列；
3. **优先消费**：后端服务同时监听多个队列，优先处理高优先级队列中的消息，使 VIP 用户的请求能够更快得到响应；
4. **分层优化**：在整体上实现系统资源的合理分配与用户体验的分层优化。

![AI服务优先队列架构](image/优先队列.png)

#### 3.3.4 大数据搜索处理

在大数据搜索处理方面，系统引入 Elasticsearch（ES）作为核心搜索引擎，以弥补传统 MySQL 基于正向索引在全文检索场景下的不足。ES 采用反向索引结构并内置分词机制，能够高效处理海量数据的模糊查询与关键词匹配。

具体实现中，当前端发起搜索请求后，后端通过 ES 提供的 API 将关键词传递至搜索引擎，由 ES 完成检索并返回结果。同时借助 IK 分词器对用户输入内容进行智能拆分（如将"我喜欢学习Java"拆分为多个关键词），显著提升搜索的召回率与准确性。

此外，为保障系统的稳定性与可用性，设计了完善的降级机制：当检测到 ES 服务异常或不可用时，系统会自动切换至 MySQL 进行兜底查询，确保功能不中断，从而在性能与可靠性之间取得平衡。

![大数据搜索处理架构](image/Elasticsearch.png)


## 4. 项目结构

```
skilio/
├── pom.xml                         # Maven 项目配置文件
├── README.md                       # 项目说明文档
├── .gitignore                      # Git 忽略配置
├── database_documentation.md       # 数据库设计文档
├── HELP.md                         # Spring Boot 帮助文档
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/
│   │   │       └── hnuit/
│   │   │           └── skilio/
│   │   │               ├── SkilioApplication.java  # Spring Boot 启动类
│   │   │               ├── common/           # 通用模块
│   │   │               │   ├── constant/     # 常量定义
│   │   │               │   ├── context/      # 线程上下文 (如用户ID)
│   │   │               │   ├── enumeration/  # 枚举类型
│   │   │               │   ├── exception/    # 自定义异常及全局异常处理
│   │   │               │   ├── properties/   # 配置属性类 (类型安全)
│   │   │               │   ├── result/       # API 统一响应结果封装
│   │   │               │   └── utils/        # 工具类 (日期、加密、字符串等)
│   │   │               ├── config/           # 配置类 (非业务相关, 如 MybatisPlus, Redis, WebMvc, WebSocket 等)
│   │   │               ├── pojo/             # 数据对象模型
│   │   │               │   ├── dto/          # 数据传输对象 (Data Transfer Object) - 用于层间数据传递
│   │   │               │   ├── entity/       # 数据库实体对象 (Entity) - 与数据库表映射
│   │   │               │   └── vo/           # 视图对象 (View Object) - 用于前端展示
│   │   │               └── server/           # 业务逻辑核心模块
│   │   │                   ├── annotation/   # 自定义注解
│   │   │                   ├── aspect/       # AOP 切面 (如日志、权限校验)
│   │   │                   ├── config/       # 业务相关配置 (如 AI, MinIO, RabbitMQ)
│   │   │                   ├── filter/       # Web 过滤器 (如 JWT 校验)
│   │   │                   ├── handler/      # 特定处理器 (如全局异常处理、WebSocket 消息处理)
│   │   │                   ├── infra/        # 基础设施层
│   │   │                   │   ├── dao/      # 数据访问对象 (Data Access Object)
│   │   │                   │   │   ├── mapper/ # MyBatis Mapper 接口
│   │   │                   │   │   └── impl/   # DAO 实现 (如有复杂逻辑)
│   │   │                   │   └── manager/  # 可重用业务组件或对第三方服务的封装 (如 RedisManager, MinIOManager)
│   │   │                   └── web/          # Web 层 (Controller)
│   │   │                       ├── admin/    # 后台管理接口
│   │   │                       ├── common/   # 通用接口 (如文件上传、验证码)
│   │   │                       └── user/     # 用户端接口
│   │   │                           ├── controller/ # 控制器 (处理 HTTP 请求)
│   │   │                           ├── interceptor/ # 拦截器 (特定于用户端的)
│   │   │                           ├── mq/       # 消息队列相关 (生产者、消费者)
│   │   │                           ├── service/  # 业务逻辑服务接口
│   │   │                           │   └── impl/ # 业务逻辑服务实现
│   │   │                           └── task/     # 定时任务
│   │   └── resources/
│   │       ├── mapper/           # MyBatis XML 映射文件
│   │       ├── static/           # 静态资源 (CSS, JavaScript, 图片等)
│   │       ├── templates/        # 模板文件 (如 Thymeleaf 邮件模板)
│   │       ├── application.yml   # Spring Boot 主配置文件
│   │       └── application-dev.yml # 开发环境配置文件
│   └── test/                     # 单元测试与集成测试代码
└── docs/                           # 项目文档目录 (可放置需求文档、设计文档等)
└── scripts/                        # 辅助脚本目录 (如部署脚本、数据库迁移脚本)

```

## 5. 核心模块详解

### 5.1 用户认证与管理 (`user` & `admin` controllers/services)
*   **注册登录**: 支持普通账号密码注册、邮箱验证码登录、微信小程序授权登录。
*   **权限控制**: 基于 JWT 实现 API 接口访问权限控制，区分用户和管理员角色。
*   **用户信息**: 用户个人资料管理、密码修改、头像上传等。
*   **员工管理**: (后台) 管理员账号的增删改查与权限分配。

### 5.2 技能发布与管理 (`skill` related services)
*   **分类标签**: 完善的技能分类和标签体系，支持后台管理。
*   **技能发布**: 用户发布 "我能教" 和 "我想学" 的技能信息，包含详细描述、图片/视频、定价 (技能币) 等。
*   **技能搜索**: 基于 Elasticsearch 实现高效、精准的技能搜索功能。
*   **技能审核**: (后台) 对用户发布的技能进行审核管理。

### 5.3 智能匹配与交换 (`match` related services)
*   **匹配算法**: 实现基于用户画像、技能标签、时间可用性等多维度的智能匹配算法。
*   **匹配推荐**: 向用户推送潜在的技能交换伙伴。
*   **交换流程**: 用户确认交换意向，建立交换关系，跟踪交换进度 (如课时安排、完成确认)。

### 5.4 虚拟货币系统 (`currency` or integrated in user/skill services)
*   **技能币管理**: 记录用户技能币的获取 (教学完成)、消费 (学习兑换)、流水。
*   **交易规则**: 定义清晰的技能币定价、兑换和交易规则。
*   **钱包功能**: 用户可以查看自己的技能币余额和交易历史。

### 5.5 消息与通知 (`message`/`notification` services, WebSocket, RabbitMQ)
*   **系统通知**: 发布平台公告、活动信息等。
*   **业务通知**: 匹配成功、交换请求、课程提醒、评价通知等通过站内信或 WebSocket 推送。
*   **邮件通知**: 重要事件 (如注册验证、密码找回) 通过邮件发送。
*   **异步消息**: 使用 RabbitMQ 处理耗时或需要解耦的通知任务。

### 5.6 文件存储 (`common` controller, `MinIOManager`)
*   **MinIO 集成**: 封装 MinIO 客户端操作，提供统一的文件上传、下载、删除接口。
*   **文件类型/大小限制**: 在配置文件或代码中定义允许上传的文件类型和大小限制。
*   **访问控制**: 生成带签名的临时访问 URL，保证私有文件的安全访问。
*   **图片处理**: (可选) 集成图片处理库进行缩放、裁剪等操作。

### 5.7 AI 能力集成 (`AIService`)
*   **通义模型封装**: `AIServiceImpl` 中封装了对阿里云 SDK 或 HTTP API 的调用。配置 `aliyun.ak`, `aliyun.sk`, `ai.tongyi.apiKey` 等参数。核心方法如 `chat(List<Message> messages, String model)`，其中 `Message` 对象包含 `role` (system, user, assistant) 和 `content`。
*   **System Prompt**: 为不同的 AI 应用场景设置特定的 System Prompt。例如，用于学习建议的 Prompt 可能包含："你是一个资深的教育规划专家，请根据用户的基础和目标，为他推荐一个合理的技能学习路径，并给出每个阶段的学习重点和资源建议。"
*   **上下文管理**: 对于多轮对话场景，需要将历史对话记录 (控制长度) 一并发送给 API。
*   **应用场景接口**: 例如：
    *   `generateLearningSuggestion(String skillName, String userProfile)`: 调用 AI 生成学习建议。
    *   `answerQuestion(String question, List<Message> history)`: 调用 AI 回答用户在特定场景下的问题。
    *   `generateSkillDescription(String skillKeywords)`: 辅助用户生成更吸引人的技能描述。
*   **错误处理**: 捕获并处理 API 调用超时、认证失败、内容安全风险等异常，并记录日志。

### 5.8 安全保障 (`JwtTokenAdminInterceptor`, `PasswordEncryption`, `GlobalExceptionHandler`)
*   **密码加密**: `PasswordEncryption` 使用 PBKDF2WithHmacSHA256 进行密钥派生，迭代次数设置为 65536 次，盐长度 16 字节，随机生成。AES 使用 256 位密钥和 CBC 模式，IV 长度 16 字节，也随机生成。存储格式为 `Salt(16B) + IV(16B) + CipherText`，确保即使主密码泄露，也需要针对每个用户的盐进行破解。**主密码 (`master-password`) 绝不能硬编码，必须通过环境变量或安全的配置管理服务注入。**
*   **API 鉴权**: `JwtTokenAdminInterceptor` 和 `JwtTokenUserInterceptor` 分别拦截管理端和用户端接口。校验 Token 签名、过期时间，并检查 Token 中的角色信息是否符合接口要求。
*   **防 XSS/CSRF**: 主要依赖前端框架的内置防护机制（如 Vue 的内容绑定默认防 XSS）。后端对用户输入进行必要的清理（如使用 OWASP Java HTML Sanitizer）。CSRF 防护可通过 SameSite Cookie 属性、校验 Origin/Referer 或使用 CSRF Token (对于传统 Web 应用更常见)。
*   **输入验证**: 使用 `javax.validation` (Hibernate Validator 实现) 对 DTO 的字段进行注解式验证（如 `@NotBlank`, `@Email`, `@Size`），在 Controller 层自动触发校验。对于复杂业务规则，在 Service 层进行手动校验。
*   **全局异常处理**: `GlobalExceptionHandler` 使用 `@RestControllerAdvice` 和 `@ExceptionHandler` 捕获不同类型的异常（如 `BusinessException`, `ValidationException`, `Exception`），返回统一格式的错误响应 (`Result` 对象)，避免向客户端暴露堆栈信息。
*   **依赖安全**: 定期使用 Maven 插件 (如 `dependency-check-maven`) 扫描项目依赖，检查是否存在已知的安全漏洞。
*   **HTTPS**: 生产环境必须使用 HTTPS 保证传输安全。

## 6. 数据库设计
详细的数据库表结构、字段说明及关系图请参考项目根目录下的 `database_documentation.md` 文件。

## 7. 开发指南

### 7.1 环境准备
*   **JDK**: 17 或更高版本
*   **Maven**: 3.8 或更高版本
*   **MySQL**: 8.0 或更高版本
*   **Redis**: 6.0 或更高版本 (配置密码，如有)
*   **MinIO**: 启动 MinIO 服务，并创建一个 Bucket (桶)
*   **RabbitMQ**: 启动 RabbitMQ 服务
*   **Elasticsearch**: 7.15.2 版本 (确保与 Easy-ES 兼容)
*   **IDE**: IntelliJ IDEA 或 Eclipse (推荐 IDEA)
*   **Node.js**: (用于前端开发) 推荐 LTS 版本

### 7.2 项目获取与配置
1.  **克隆代码**:
   ```bash
    git clone https://github.com/yourusername/skilio.git # 替换为你的仓库地址
   cd skilio
   ```
2.  **配置 application-dev.yml**:
    *   将 `src/main/resources/application-dev.yml.example` (如果存在) 复制为 `application-dev.yml`，或者直接修改 `application-dev.yml`。
    *   **数据库**: 配置 MySQL 的 URL、用户名、密码。
    *   **Redis**: 配置 Redis 的地址、端口、密码 (如有)。
    *   **MinIO**: 配置 MinIO 的 Endpoint (URL)、Access Key、Secret Key 以及使用的 Bucket 名称。
    *   **RabbitMQ**: 配置 RabbitMQ 的地址、端口、用户名、密码、Virtual Host。
    *   **Elasticsearch**: 配置 Elasticsearch 的地址和端口。
    *   **JWT**: 配置 JWT 密钥 (`secret-key`) 和过期时间 (`ttl`)。
    *   **AI**: 配置阿里云通义大模型的 API Key。
    *   **邮箱**: 配置邮箱服务器 (SMTP) 地址、端口、用户名、密码/授权码以及发件人地址。
    *   **密码加密主密钥**: 配置 `PasswordEncryption` 使用的主密码 (`skilio.security.master-password`)。**首次启动前或部署时**，务必执行以下 Java 代码生成一个强随机密钥，并将其配置到环境变量 `SKILIO_MASTER_PASSWORD` 或其他安全的位置，然后在 `application-dev.yml` (或对应环境的配置文件) 中引用该环境变量：
        ```java
        // 在一个临时的 main 方法或测试用例中执行
        public static void main(String[] args) {
            System.out.println("Generated Master Key: " + com.hnuit.skilio.common.utils.PasswordEncryption.generateRandomKey());
        }
        ```
        配置文件示例:
        ```yaml
        skilio:
          security:
            master-password: ${SKILIO_MASTER_PASSWORD}
        ```
3.  **数据库初始化**:
    *   在 MySQL 中创建名为 `skilio` (或你在配置文件中指定的名称) 的数据库，字符集推荐使用 `utf8mb4`。
    *   找到项目中的 SQL 初始化脚本 (例如在 `docs/sql/` 或 `scripts/` 目录下，根据实际情况查找)，并执行脚本创建表结构和初始化数据。
4.  **Maven 依赖**: 在 IDE 中打开项目，等待 Maven 自动下载所有依赖项。如果下载失败，请检查 Maven 配置和网络连接。
5.  **(可选) 本地启动依赖服务 (使用 Docker)**:
    如果本地没有安装 Redis, MinIO, RabbitMQ, Elasticsearch，可以使用 Docker 快速启动：
    ```bash
    # 启动 Redis (端口 6379)
    docker run -d --name skilio-redis -p 6379:6379 redis:6

    # 启动 MinIO (控制台 9001, API 9000)
    # 启动后访问 http://localhost:9001 创建名为 skilio-bucket (或配置中指定的名称) 的 Bucket
    docker run -d --name skilio-minio \
      -p 9000:9000 -p 9001:9001 \
      -e "MINIO_ROOT_USER=minioadmin" \
      -e "MINIO_ROOT_PASSWORD=minioadmin" \
      minio/minio server /data --console-address ":9001"

    # 启动 RabbitMQ (端口 5672, 管理界面 15672)
    # 访问 http://localhost:15672 用户名/密码: guest/guest
    docker run -d --name skilio-rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:3-management

    # 启动 Elasticsearch (端口 9200, 9300)
    # 注意内存限制，如果机器内存较小可能需要调整 -e ES_JAVA_OPTS
    docker run -d --name skilio-es -p 9200:9200 -p 9300:9300 \
      -e "discovery.type=single-node" \
      -e "ES_JAVA_OPTS=-Xms512m -Xmx512m" \
      elasticsearch:7.15.2
    ```
    *确保 Docker 已正确安装并运行。*
    *根据需要调整 Docker 命令中的端口映射和环境变量。*

### 7.3 构建与运行
1.  **编译项目** (可选，IDE 通常会自动编译):
   ```bash
   mvn clean package -DskipTests
   ```
2.  **运行应用**:
    *   **通过 IDE**: 找到 `SkilioApplication.java` 类，右键选择 "Run" 或 "Debug"。
    *   **通过 Maven**:
        ```bash
        mvn spring-boot:run
        ```
    *   **通过 JAR 包**:
        ```bash
        java -jar target/skilio-0.0.1-SNAPSHOT.jar --spring.profiles.active=dev
        ```
        *(确保先执行了 `mvn package`)*
3.  **服务检查**:
    *   应用启动后，检查控制台日志确保没有报错。
    *   访问 API 文档: `http://localhost:8080/doc.html` (端口号以实际配置为准)。
    *   尝试调用一个简单的 API (如健康检查接口，如果提供的话) 确认服务正常。
4.  **运行测试**: 执行所有单元测试和集成测试
    ```bash
    mvn test
    ```

### 7.4 代码规范与风格
*   遵循阿里巴巴 Java 开发手册 (可以使用对应的 IDE 插件进行检查)。
*   使用 Lombok 简化代码，避免冗余的 Getter/Setter/构造函数等。
*   **注释**: 
    *   类、接口、枚举需要添加 Javadoc 注释说明其用途。
    *   公共方法 (public/protected) 需要添加 Javadoc 注释，说明方法功能、参数 (`@param`)、返回值 (`@return`) 和可能抛出的异常 (`@throws`)。
    *   复杂的代码逻辑块需要添加行注释或块注释解释其目的和实现思路。
*   **命名**: 遵循 Java 命名规范，力求清晰、表意明确。
*   **代码格式化**: 使用统一的代码格式化模板 (可以在 IDE 中配置，如 Google Java Format 或 Alibaba Java Code Format)。
*   **提交信息**: 遵循 Conventional Commits 规范 (如 `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`, `chore:`)，便于生成 Changelog 和版本管理。

### 7.5 代码贡献
1.  Fork 本项目到你的 GitHub 账号。
2.  将你 Fork 的项目克隆到本地: `git clone https://github.com/your-username/skilio.git`
3.  创建新的开发分支: `git checkout -b feature/your-amazing-feature` 或 `fix/issue-number`
4.  进行代码开发和修改。
5.  提交你的更改: `git commit -m 'feat: Add some amazing feature'` (遵循 Conventional Commits 规范)
6.  将本地分支推送到你的远程仓库: `git push origin feature/your-amazing-feature`
7.  在 GitHub 上，从你的分支向原始仓库的 `main` 或 `develop` 分支发起 Pull Request。
8.  等待 Code Review 和合并。

## 8. API 文档
项目集成了 Knife4j 提供强大的 API 文档和在线调试功能。
*   **Knife4j 接口文档**: 启动项目后，访问 `http://localhost:8080/doc.html` (端口号以配置为准)
*   **OpenAPI 规范**: `http://localhost:8080/v3/api-docs`

## 9. 部署建议 (可选)
*   **打包**: 使用 `mvn clean package` 生成可执行的 JAR 包。
*   **服务器**: 准备 Linux 服务器环境 (推荐 CentOS 或 Ubuntu)。
*   **环境**: 安装 Java 运行环境 (JRE/JDK 17+)。
*   **依赖服务**: 部署并配置好 MySQL, Redis, MinIO, RabbitMQ, Elasticsearch。
*   **配置文件**: 使用 `spring.profiles.active` 区分不同环境 (dev, test, prod)，将生产环境的配置文件 `application-prod.yml` 放置在 JAR 包外部或使用配置中心管理。
*   **运行**: 使用 `nohup java -jar skilio-*.jar --spring.profiles.active=prod > app.log 2>&1 &` 后台运行应用。
*   **反向代理**: (可选) 使用 Nginx 作为反向代理，配置 HTTPS 证书，提高安全性。
*   **容器化**: (可选) 使用 Docker 和 Docker Compose / Kubernetes 进行容器化部署。下面是一个简化的 `docker-compose.yml` 示例，用于本地或简单环境部署：
    ```yaml
    version: '3.8'

    services:
      redis:
        image: redis:6
        container_name: skilio-redis
        ports:
          - "6379:6379"
        # volumes:
        #   - redis_data:/data

      minio:
        image: minio/minio
        container_name: skilio-minio
        ports:
          - "9000:9000"
          - "9001:9001"
        environment:
          MINIO_ROOT_USER: minioadmin # 生产环境应使用更安全的凭证
          MINIO_ROOT_PASSWORD: minioadmin
        command: server /data --console-address ":9001"
        # volumes:
        #   - minio_data:/data

      rabbitmq:
        image: rabbitmq:3-management
        container_name: skilio-rabbitmq
        ports:
          - "5672:5672"
          - "15672:15672"
        environment:
          RABBITMQ_DEFAULT_USER: guest # 生产环境应修改默认用户和密码
          RABBITMQ_DEFAULT_PASS: guest
        # volumes:
        #   - rabbitmq_data:/var/lib/rabbitmq

      elasticsearch:
        image: elasticsearch:7.15.2
        container_name: skilio-es
        ports:
          - "9200:9200"
          - "9300:9300"
        environment:
          discovery.type: single-node
          ES_JAVA_OPTS: -Xms512m -Xmx512m # 根据服务器资源调整
        # volumes:
        #   - es_data:/usr/share/elasticsearch/data

      skilio-app:
        # build: . # 如果有 Dockerfile，可以在此构建镜像
        image: your-dockerhub-username/skilio:latest # 或者使用已构建好的镜像
        container_name: skilio-app
        ports:
          - "8080:8080"
        depends_on:
          - redis
          - minio
          - rabbitmq
          - elasticsearch
          # - mysql # 如果 MySQL 也容器化
        environment:
          SPRING_PROFILES_ACTIVE: prod # 或其他环境
          # 将 application-prod.yml 中的配置通过环境变量覆盖
          SPRING_DATASOURCE_URL: jdbc:mysql://<mysql_host>:3306/skilio?useUnicode=true&characterEncoding=utf-8&serverTimezone=Asia/Shanghai
          SPRING_DATASOURCE_USERNAME: <db_user>
          SPRING_DATASOURCE_PASSWORD: <db_password>
          SPRING_REDIS_HOST: redis
          SPRING_RABBITMQ_HOST: rabbitmq
          MINIO_ENDPOINT: http://minio:9000
          MINIO_ACCESS_KEY: minioadmin
          MINIO_SECRET_KEY: minioadmin
          EASY_ES_ADDRESS: elasticsearch:9200
          SKILIO_SECURITY_MASTER_PASSWORD: ${SKILIO_MASTER_PASSWORD_FROM_ENV} # 从宿主机环境变量读取
          # ... 其他配置
        # volumes:
        #   - ./logs:/app/logs # 挂载日志目录

    # volumes:
    #   redis_data:
    #   minio_data:
    #   rabbitmq_data:
    #   es_data:

    # networks: # (可选) 定义自定义网络
    #   skilio-net:
    ```
    *注意：这只是一个基础示例，生产环境需要根据实际情况进行调整，特别是资源限制、数据卷持久化、网络配置和安全凭证管理。*

## 10. API 使用示例 (可选)

假设有一个获取技能分类列表的公共 API `/api/user/skill/categories` (GET)。

```bash
curl -X GET http://localhost:8080/api/user/skill/categories
```

假设有一个获取当前用户信息的保护 API `/api/user/me` (GET)，需要 JWT 认证。

1.  先通过登录接口 (例如 `/api/user/login` POST) 获取 Token:
    ```bash
    # 假设登录成功返回 { "code": 0, "message": "success", "data": { "token": "your_jwt_token_here" } }
    TOKEN=$(curl -X POST http://localhost:8080/api/user/login \
              -H "Content-Type: application/json" \
              -d '{"username": "testuser", "password": "password123"}' | jq -r .data.token)
    ```
2.  使用获取到的 Token 访问受保护接口:
   ```bash
    curl -X GET http://localhost:8080/api/user/me \
         -H "Authorization: Bearer $TOKEN"
    ```

*(具体的 API 路径和请求/响应格式请参考 Knife4j 文档)*

## 11. License
*(建议在此处添加项目的开源许可证信息，例如 MIT, Apache 2.0 等)*

```
Copyright [年份] [版权持有者]

[许可证正文]
```
如果尚未确定许可证，可以暂时留空或写明 "All Rights Reserved"。

## 12. 联系方式
如有任何疑问或建议，请通过以下方式联系项目维护者：
*   **小瑞**: 1531490315@qq.com
*   **小晔**: 2738639426@qq.com
*   **小明**: 2825288248@qq.com

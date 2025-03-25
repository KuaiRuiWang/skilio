# 兴趣技能交换平台项目介绍 (Skilio)

## 项目背景
本项目旨在为大学生和职场新人提供一个低成本学习技能的平台。用户可以通过平台发布自己能够教授的技能（如Vue前端）以及想要学习的技能（如吉他），平台通过算法推荐匹配对象，帮助用户实现技能交换。

## 核心功能

### 技能匹配
- **我能教**：用户可以发布自己擅长的技能，如编程、设计等。
- **想学**：用户可以发布自己想要学习的技能，如吉他、摄影等。
- **算法推荐**：平台通过算法为用户推荐匹配的技能交换对象。

### 虚拟货币体系
- **技能币**：用户通过教授技能获得"技能币"，每教授1小时可获得一定数量的技能币。
- **兑换学习资格**：用户可以使用技能币兑换其他技能的学习资格。

### 成就系统
- **学习时长排行榜**：展示用户的学习时长排名，激励用户持续学习。
- **技能证书**：用户完成一定时长的学习后，可获得技能证书，并可分享到朋友圈。

## 技术架构

### 后端架构
- **开发框架**：Spring Boot 2.6.13
- **数据库**：MySQL
- **ORM框架**：MyBatis-Plus 3.5.3.1
- **数据库连接池**：Druid 1.2.21
- **身份认证**：JWT (JSON Web Token)
- **文档工具**：SpringDoc + Knife4j 4.1.0
- **文件存储**：MinIO 对象存储服务
- **缓存**：Redis
- **AI集成**：通义大模型API

### 前端技术
- **用户端**：Vue.js + 微信小程序
- **后台管理**：Vue.js

## 项目结构
```
src/
├── main/
│   ├── java/
│   │   └── com/
│   │       └── hnuit/
│   │           └── skilio/
│   │               ├── common/           # 通用功能
│   │               │   ├── constant/     # 常量定义
│   │               │   ├── context/      # 上下文
│   │               │   ├── enumeration/  # 枚举类型
│   │               │   ├── exception/    # 异常类
│   │               │   ├── properties/   # 配置属性
│   │               │   ├── result/       # 结果封装
│   │               │   └── utils/        # 工具类
│   │               ├── pojo/             # 数据模型
│   │               │   ├── dto/          # 数据传输对象
│   │               │   └── vo/           # 视图对象
│   │               ├── server/           # 服务层
│   │               │   ├── annotation/   # 注解定义
│   │               │   ├── aspect/       # AOP切面
│   │               │   ├── config/       # 配置类
│   │               │   ├── filter/       # 过滤器
│   │               │   ├── handler/      # 处理器
│   │               │   ├── infra/        # 基础设施
│   │               │   └── web/          # Web控制器
│   │               └── SkilioApplication.java  # 应用入口
│   └── resources/
│       ├── mapper/           # MyBatis映射文件
│       ├── static/           # 静态资源
│       ├── application.yml   # 主配置文件
│       └── application-dev.yml  # 开发环境配置
└── test/                     # 测试代码
```

## 核心功能模块

### 用户认证
- 支持普通用户注册、登录
- 支持微信小程序用户登录
- 支持员工账号管理

### 技能管理
- 技能分类与标签体系
- 技能发布与搜索
- 技能推荐算法

### 交换匹配
- 智能匹配算法
- 匹配结果推送
- 交换进度跟踪

### 虚拟货币
- 技能币获取与消费
- 技能币交易记录
- 兑换与消费规则

### 消息通知
- 系统消息推送
- 匹配成功通知
- 技能课程提醒

### 安全保障
- 高级密码加密（AES-256-CBC + PBKDF2）
- API接口鉴权
- 敏感数据保护

### AI赋能
- 通义AI模型集成
- 智能技能匹配
- 学习建议生成

## 安全特性

### 密码加密方案
我们采用AES-256-CBC + PBKDF2算法保护敏感数据，具体实现如下：

**技术参数**
| 参数                | 值                   | 说明                              |
|---------------------|---------------------|----------------------------------|
| 加密算法            | AES-256-CBC         | 军事级加密标准                     |
| 密钥派生算法        | PBKDF2WithHmacSHA256| 迭代次数65536次                   |
| 盐长度              | 16 bytes            | 每次加密随机生成                   |
| IV长度              | 16 bytes            | 保证CBC模式安全性                  |

**加密流程**
1. 随机生成16字节盐和16字节IV
2. 使用PBKDF2算法派生256位密钥
3. 执行AES-CBC加密
4. 组合结构：`Salt(16B) + IV(16B) + CipherText`

#### 使用示例
```java
// 加密
String encrypted = PasswordEncryption.encrypt("敏感数据", "master_password");

// 解密 
String original = PasswordEncryption.decrypt(encrypted, "master_password");

// 生成随机密钥（用于主密码）
String randomKey = PasswordEncryption.generateRandomKey();
```

#### 安全实践
1. **主密码管理**：建议使用`generateRandomKey()`生成256位密钥，并存储在安全的位置
2. **数据存储**：加密结果可直接存储数据库，无需额外处理盐和IV
3. **传输安全**：加密数据应通过HTTPS传输
4. **异常处理**：捕获`CryptoException`并记录日志，避免泄露堆栈信息

## 文件存储系统

### MinIO对象存储
项目使用MinIO作为文件存储解决方案，主要特点：

1. **高性能**：支持高并发读写操作
2. **安全可靠**：支持加密存储和访问控制
3. **易扩展**：通过水平扩展支持PB级数据存储
4. **兼容S3 API**：与AWS S3 API兼容，便于迁移

### 存储配置
- 存储桶（Bucket）：专用存储空间
- 访问控制：基于API密钥的访问控制
- 文件限制：
  - 图片大小限制：可配置（默认100MB）
  - 文件大小限制：可配置（默认100MB）

### 存储功能
- 图片上传与处理
- 文件存储与下载
- 临时URL生成
- 文件类型验证

## AI集成

### 通义大模型集成
项目集成了阿里云通义大模型API，提供智能对话能力：

1. **模型选择**：支持通义千问（qwen-plus等）
2. **系统提示**：可设置专业领域系统提示
3. **上下文对话**：支持多轮对话交互
4. **错误处理**：完善的异常处理机制

### 应用场景
- 智能技能匹配推荐
- 学习路径规划
- 个性化学习建议
- 内容智能生成

## 开发指南

### 环境准备
1. **依赖工具**：
   - JDK 17+
   - Maven 3.8+
   - MySQL 8.0+
   - Redis 6.0+
   - MinIO Server
   
2. **克隆代码**：
   ```bash
   git clone https://github.com/yourusername/skilio.git
   cd skilio
   ```

3. **配置数据库**：
   - 创建数据库：`skilio`
   - 执行初始化SQL脚本（位于`/doc/sql/`目录）

4. **配置参数**：
   - 复制`application-dev.yml.example`为`application-dev.yml`
   - 配置数据库连接、MinIO、Redis等参数

### 构建与运行
1. **编译项目**：
   ```bash
   mvn clean package -DskipTests
   ```

2. **运行应用**：
   ```bash
   java -jar target/skilio-0.0.1-SNAPSHOT.jar
   ```

3. **访问API文档**：
   浏览器访问：`http://localhost:8080/doc.html`

### 代码贡献
1. Fork项目并克隆到本地
2. 创建新的分支进行开发 (`git checkout -b feature/your-feature`)
3. 提交更改 (`git commit -am 'Add new feature'`)
4. 推送到远程分支 (`git push origin feature/your-feature`)
5. 创建Pull Request

## API文档
- Knife4j文档地址：`http://localhost:8080/doc.html`
- OpenAPI规范：`http://localhost:8080/v3/api-docs`

## 联系方式
如有任何问题，请联系项目维护者：
- 小瑞：1531490315@qq.com
- 小晔：2738639426@qq.com
- 小明：2825288248@qq.com
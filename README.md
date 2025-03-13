# 兴趣技能交换平台项目介绍

## 项目背景
本项目旨在为大学生和职场新人提供一个低成本学习技能的平台。用户可以通过平台发布自己能够教授的技能（如Vue前端）以及想要学习的技能（如吉他），平台通过算法推荐匹配对象，帮助用户实现技能交换。

## 核心功能

### 技能匹配
- **我能教**：用户可以发布自己擅长的技能，如编程、设计等。
- **想学**：用户可以发布自己想要学习的技能，如吉他、摄影等。
- **算法推荐**：平台通过算法为用户推荐匹配的技能交换对象。

### 虚拟货币体系
- **技能币**：用户通过教授技能获得“技能币”，每教授1小时可获得一定数量的技能币。
- **兑换学习资格**：用户可以使用技能币兑换其他技能的学习资格。

### 成就系统
- **学习时长排行榜**：展示用户的学习时长排名，激励用户持续学习。
- **技能证书**：用户完成一定时长的学习后，可获得技能证书，并可分享到朋友圈。

## 技术栈
- **后端**：Spring Boot、MySQL
- **前端**：Vue.js、微信小程序
- **算法**：基于用户技能标签的匹配算法

## 开发指南
1. **环境搭建**：确保已安装JDK、Maven、MySQL等开发环境。
2. **项目启动**：克隆项目后，使用Maven进行依赖安装，并启动Spring Boot应用。
3. **数据库配置**：在`application.yml`中配置MySQL数据库连接信息。
4. **API文档**：访问`http://localhost:8080/swagger-ui.html`查看API文档。

## 项目特点
# 安全加密子系统 - SecureCryptoCore

[![Java Version](https://img.shields.io/badge/Java-17%2B-blue)](https://openjdk.org/)
[![Security Level](https://img.shields.io/badge/Security-AES--256%2FPBES2-green)](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf)
核心特性 🔒

加密架构
```mermaid
graph LR
    A[原始数据] --> B(PBKDF2密钥派生)
    B --> C{AES-256/CBC加密}
    C --> D[Base64编码输出]
    D --> E[(安全存储)]
    
    E --> F[Base64解码]
    F --> G{AES-256/CBC解密}
    G --> H[原始数据]
#技术矩阵：
特性	              实现方案	            NIST合规性
密钥派生算法	PBKDF2WithHmacSHA256	    SP 800-132
加密模式	        AES-256/CBC/PKCS5Padding    FIPS 197
盐值生成	        SecureRandom(16字节)	    SP 800-63B
初始化向量(IV)	随机生成16字节	            SP 800-38A
迭代次数	        65,536	                    Level 3

## 贡献指南
欢迎贡献代码！请遵循以下步骤：
1. Fork项目并克隆到本地。
2. 创建新的分支进行开发。
3. 提交Pull Request，并描述你的修改内容。

## 联系信息
如有任何问题，请联系项目维护者：
1531490315@qq.com 小瑞
2738639426@qq.com 小晔
2825288248@qq.com 小明

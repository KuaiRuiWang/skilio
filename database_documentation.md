# 数据库结构文档

## 用户管理

### 用户表 (user)

存储用户核心信息

| 列名 | 类型 | 约束 | 描述 |
|------|------|------|------|
| id | BIGINT UNSIGNED | PRIMARY KEY | 主键ID |
| openid | VARCHAR(255) | NOT NULL, UNIQUE | 微信开放ID |
| name | VARCHAR(100) | NOT NULL | 真实姓名 |
| username | VARCHAR(50) | NOT NULL, UNIQUE | 平台唯一昵称 |
| phone | VARCHAR(20) | UNIQUE | 加密手机号 |
| email | VARCHAR(255) | UNIQUE | 加密邮箱 |
| password | VARCHAR(255) | NOT NULL | 加密密码 |
| sex | VARCHAR(10) | | 性别 |
| id_number | VARCHAR(255) | | 加密身份证号 |
| avatar_url | VARCHAR(512) | | 头像云存储路径 |
| bio | VARCHAR(200) | | 简介内容 |
| location | VARCHAR(50) | | 地理位置 |
| personal_url | VARCHAR(512) | | 个人主页URL |
| status | ENUM('active', 'pending_deletion', 'deleted') | NOT NULL, DEFAULT 'active' | 账号状态 |
| last_online | BIGINT | | 最后在线时间戳 |
| create_time | DATETIME | NOT NULL, DEFAULT CURRENT_TIMESTAMP | 注册时间 |
| update_time | DATETIME | NOT NULL, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 最后更新时间 |

**索引：**
- idx_status - 账号状态索引
- idx_online - 最后在线时间索引

### 验证码表 (verification_codes)

支持双通道验证

| 列名 | 类型 | 约束 | 描述 |
|------|------|------|------|
| id | BIGINT UNSIGNED | PRIMARY KEY | 主键ID |
| phone | VARCHAR(20) | | 接收手机号 |
| email | VARCHAR(255) | | 接收邮箱 |
| verification_code | VARCHAR(20) | NOT NULL | 6位数字验证码 |
| create_time | DATETIME | NOT NULL, DEFAULT CURRENT_TIMESTAMP | 创建时间 |
| expires_time | DATETIME | NOT NULL | 过期时间 |

**索引：**
- idx_phone_code - 手机号和验证码联合索引
- idx_email_code - 邮箱和验证码联合索引
- idx_expires - 过期时间索引

### 用户协议记录表 (user_agreements)

合规性保障

| 列名 | 类型 | 约束 | 描述 |
|------|------|------|------|
| id | BIGINT UNSIGNED | PRIMARY KEY | 主键ID |
| user_id | BIGINT UNSIGNED | NOT NULL | 关联用户ID |
| agreement_version | VARCHAR(50) | NOT NULL | 协议版本号 |
| privacy_policy_version | VARCHAR(50) | NOT NULL | 隐私政策版本 |
| accept_time | DATETIME | NOT NULL, DEFAULT CURRENT_TIMESTAMP | 接受时间 |

**索引：**
- idx_user_versions - 用户ID和版本号联合索引

### 员工表 (employee)

存储账号、权限及基础信息

| 列名 | 类型 | 约束 | 描述 |
|------|------|------|------|
| id | BIGINT | PRIMARY KEY, AUTO_INCREMENT | 主键ID，自增 |
| username | VARCHAR(255) | NOT NULL, UNIQUE | 用户名（唯一，用于登录） |
| name | VARCHAR(255) | NOT NULL | 员工姓名 |
| password | VARCHAR(500) | NOT NULL | 加密后的密码（哈希值） |
| phone | VARCHAR(20) | UNIQUE | 手机号（唯一，允许NULL） |
| email | VARCHAR(255) | UNIQUE | 邮箱（唯一，允许NULL） |
| sex | ENUM('男', '女', '其他') | DEFAULT NULL | 性别：男/女/其他 |
| status | TINYINT | NOT NULL, DEFAULT 1 | 账号状态：0-停用, 1-启用 |
| permission_level | TINYINT | NOT NULL | 权限等级：0-超级管理员, 1-普通管理员, 2-员工 |
| create_time | DATETIME | DEFAULT CURRENT_TIMESTAMP | 创建时间（自动填充） |
| update_time | DATETIME | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 最后更新时间（自动更新） |
| create_user | BIGINT | | 创建人ID（引用本表id，允许NULL表示系统创建） |
| update_user | BIGINT | | 最后更新人ID（引用本表id，允许NULL） |

**索引：**
- idx_phone - 手机号索引
- idx_email - 邮箱索引
- idx_name - 姓名索引


## 课程与技能

### 技能课程分类表 (skill_categories)

支持多级分类的技能分类表

| 列名 | 类型 | 约束 | 描述 |
|------|------|------|------|
| id | INT UNSIGNED | PRIMARY KEY | 主键ID |
| category_name | VARCHAR(255) | NOT NULL | 分类名称 |
| status | BOOLEAN | NOT NULL, DEFAULT TRUE | 状态：true-启用, false-禁用 |
| create_time | DATETIME | NOT NULL, DEFAULT CURRENT_TIMESTAMP | 创建时间 |
| update_time | DATETIME | NOT NULL, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 更新时间 |

### 技能课程表 (skill_courses)

存储技能课程详细信息

| 列名 | 类型 | 约束 | 描述 |
|------|------|------|------|
| id | INT UNSIGNED | PRIMARY KEY | 主键ID |
| user_id | INT | NOT NULL | 关联用户表主键 |
| category_id | INT | NOT NULL | 关联技能分类表主键 |
| course_name | VARCHAR(255) | NOT NULL | 技能课程名称 |
| image_url | VARCHAR(512) | DEFAULT NULL | 封面图,允许无封面图 |
| description | TEXT | | 课程描述 |
| skillcoin_price | DECIMAL(10,2) | NOT NULL, CHECK (skillcoin_price >= 0) | 技能币价格 |
| create_time | DATETIME | NOT NULL, DEFAULT CURRENT_TIMESTAMP | 创建时间 |
| update_time | DATETIME | NOT NULL, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 更新时间 |

**索引：**
- idx_user_category - 用户ID和分类ID联合索引

### 技能教授表 (skill_teach)

存储用户发布的技能教学信息，支持平台展示和交易匹配

| 列名 | 类型 | 约束 | 描述 |
|------|------|------|------|
| id | BIGINT UNSIGNED | PRIMARY KEY | 主键，自增 |
| user_id | BIGINT | NOT NULL | 用户ID（逻辑外键，关联用户表） |
| category_id | BIGINT | NOT NULL | 技能分类ID（逻辑外键，关联技能分类表） |
| course_name | VARCHAR(255) | NOT NULL | 技能课程名称（如"吉他弹唱入门"） |
| description | TEXT | NOT NULL | 详细描述（教学内容、方式、适合人群等） |
| image_url | VARCHAR(512) | | 课程封面图URL |
| skillcoin_price | DECIMAL(10, 2) | NOT NULL | 技能币价格（支持两位小数） |
| create_time | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | 创建时间 |
| update_time | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 更新时间 |

**索引：**
- idx_user_id - 用户ID索引
- idx_category_id - 分类ID索引

### 技能学习表 (skill_learn)

记录用户学习需求，用于匹配教学服务和展示热门内容

| 列名 | 类型 | 约束 | 描述 |
|------|------|------|------|
| id | BIGINT UNSIGNED | PRIMARY KEY | 主键，自增 |
| user_id | BIGINT | NOT NULL | 用户ID（逻辑外键，关联用户表） |
| category_id | BIGINT | NOT NULL | 技能分类ID（逻辑外键，关联技能分类表） |
| course_name | VARCHAR(255) | NOT NULL | 技能课程名称（如"想学习吉他弹唱入门"） |
| description | TEXT | NOT NULL | 学习需求描述（目标/基础等信息） |
| skillcoin_price | DECIMAL(10, 2) | NOT NULL | 技能币价格（支持两位小数） |
| status | ENUM('pending', 'matched', 'completed') | NOT NULL, DEFAULT 'pending' | 状态：待匹配/已匹配/已完成 |
| create_time | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | 创建时间 |
| update_time | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 更新时间 |

**索引：**
- idx_user_id - 用户ID索引
- idx_category_id - 分类ID索引
- idx_status - 状态索引

## 订单管理

### 订单表 (orders)

记录用户预约及支付信息

| 列名 | 类型 | 约束 | 描述 |
|------|------|------|------|
| id | BIGINT UNSIGNED | PRIMARY KEY, AUTO_INCREMENT | 自增主键 |
| course_id | BIGINT UNSIGNED | NOT NULL | 课程ID，关联课程表 |
| user_buy_id | BIGINT UNSIGNED | NOT NULL | 买方用户ID，关联用户表 |
| user_sell_id | BIGINT UNSIGNED | NOT NULL | 卖方用户ID，关联用户表 |
| total_amount | DECIMAL(10, 2) UNSIGNED | NOT NULL | 总金额（单位：币） |
| transaction_method | VARCHAR(20) | NOT NULL | 支付方式（如：微信支付） |
| status | VARCHAR(20) | NOT NULL | 订单状态(进行中,已完成) |
| start_time | DATETIME | NOT NULL | 预约开始时间 |
| end_time | DATETIME | NOT NULL | 预约结束时间 |
| create_time | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | 订单创建时间 |
| update_time | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 订单更新时间 |

**索引：**
- idx_course_id - 课程ID索引
- idx_user_buy_id - 买方用户ID索引
- idx_user_sell_id - 卖方用户ID索引
- idx_status - 状态索引

## 消息系统

### 会话聊天表 (chat_sessions)

聊天会话主表

| 列名 | 类型 | 约束 | 描述 |
|------|------|------|------|
| id | BIGINT UNSIGNED | PRIMARY KEY | 会话ID |
| course_id | INT | NOT NULL | 关联课程ID |
| user_buy_id | INT | NOT NULL | 买方用户ID |
| user_sell_id | INT | NOT NULL | 卖方用户ID |
| last_message | VARCHAR(500) | | 最后消息内容 |
| unread_count | INT | DEFAULT 0 | 接收方未读数 |
| update_time | DATETIME | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 最后更新时间 |
| chat_history | JSON | | 全量对话记录 |

**索引：**
- idx_course - 课程ID索引
- idx_user_buy - 买方用户ID索引
- idx_user_sell - 卖方用户ID索引

## 成就系统

### 成就定义表 (achievements)

成就定义表

| 列名 | 类型 | 约束 | 描述 |
|------|------|------|------|
| id | BIGINT UNSIGNED | PRIMARY KEY | 成就ID |
| name | VARCHAR(50) | NOT NULL | 成就名称 |
| icon_url | VARCHAR(255) | NOT NULL, DEFAULT 'default_icon.png' | 图标路径 |
| description | TEXT | | 详细描述 |
| unlock_conditions | INT | NOT NULL | 成就完成条件 |
| skillcoin_reward | INT | NOT NULL | 奖励技能币 |
| status | INT | NOT NULL, DEFAULT 1 | 启用状态 |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | 创建时间 |
| updated_at | DATETIME | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 更新时间 |

**索引：**
- idx_unique_name - 成就名称唯一索引

### 用户成就进度表 (user_achievements)

用户成就进度表

| 列名 | 类型 | 约束 | 描述 |
|------|------|------|------|
| id | BIGINT UNSIGNED | PRIMARY KEY | 用户成就ID |
| user_id | BIGINT UNSIGNED | NOT NULL | 用户ID |
| achievement_id | BIGINT UNSIGNED | NOT NULL | 成就ID |
| is_completed | INT UNSIGNED | DEFAULT 0 | 是否完成(默认为0否 1是) |
| completion_progress | INT UNSIGNED | DEFAULT 0 | 当前进度(默认为0) |

## 排行榜与技能币

### 排行榜表 (leaderboard)

记录用户技能资产信息，用于排行榜展示

| 列名 | 类型 | 约束 | 描述 |
|------|------|------|------|
| id | BIGINT | PRIMARY KEY | 主键ID，唯一标识一条排行榜记录 |
| user_id | BIGINT | NOT NULL, UNIQUE | 用户ID（逻辑外键，关联用户表），每个用户唯一对应一条记录 |
| teach_count | INT | NOT NULL, DEFAULT 0, CHECK (teach_count >= 0) | 教授课程数量，非负数 |
| learn_count | INT | NOT NULL, DEFAULT 0, CHECK (learn_count >= 0) | 学习课程数量，非负数 |
| skill_count | INT | NOT NULL, DEFAULT 0, CHECK (skill_count >= 0) | 已认证的技能数量，非负数 |
| skillcoin_balance | DECIMAL(10, 2) | NOT NULL, DEFAULT 0.00, CHECK (skillcoin_balance >= 0) | 技能币实时余额（非负数），用于排名计算 |
| update_time | DATETIME | NOT NULL, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 最后更新时间，自动维护 |

### 技能币余额表 (skillcoin_balances)

管理用户技能币账户信息

| 列名 | 类型 | 约束 | 描述 |
|------|------|------|------|
| id | BIGINT | PRIMARY KEY | 主键ID，唯一标识一条余额记录 |
| user_id | BIGINT | NOT NULL, UNIQUE | 用户ID（逻辑外键，关联用户表），每个用户唯一对应一个账户 |
| skillcoin_balance | DECIMAL(10, 2) | NOT NULL, DEFAULT 0.00, CHECK (skillcoin_balance >= 0) | 技能币实时余额（非负数） |
| create_time | DATETIME | NOT NULL, DEFAULT CURRENT_TIMESTAMP | 账户创建时间 |
| update_time | DATETIME | NOT NULL, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 最后更新时间，自动维护 |

### 技能币记录表 (skillcoin_records)

记录所有技能币交易明细

| 列名 | 类型 | 约束 | 描述 |
|------|------|------|------|
| id | BIGINT | PRIMARY KEY | 主键ID，唯一标识一条交易记录 |
| account_id | BIGINT | NOT NULL | 账户ID（逻辑外键，关联技能币余额表），表示交易所属账户 |
| transaction_type | VARCHAR(50) | NOT NULL | 交易类型：充值/消费/提现/奖励/教学收入 |
| transaction_amount | DECIMAL(10, 2) | NOT NULL | 交易金额（正数表示收入，负数表示支出） |
| transaction_method | ENUM('支付宝', '微信', '银行卡') | NULL | 支付方式（仅充值/提现时非空） |
| transaction_time | DATETIME | NOT NULL, DEFAULT CURRENT_TIMESTAMP | 交易发生时间 |
| transaction_description | TEXT | | 交易描述（如"购买课程《Python入门》"） |

## 数据库关系图

```
user <-- user_agreements
user <-- leaderboard
user <-- skillcoin_balances
user <-- user_achievements

skill_categories <-- skill_courses
skill_categories <-- skill_teach
skill_categories <-- skill_learn

skillcoin_balances <-- skillcoin_records

achievements <-- user_achievements

employee <-- employee (self-referencing for create_user/update_user)
```

## 数据约束和业务规则

1. 用户账户状态管理：用户表中的status字段控制用户账号的生命周期
2. 验证码机制：支持手机号和邮箱双通道验证，设有过期时间
3. 合规保障：记录用户对协议和隐私政策的接受历史
4. 技能币不允许为负值：所有相关表均有CHECK约束确保非负
5. 订单状态流转：订单表通过status字段跟踪交易状态
6. 成就解锁机制：通过completion_progress字段记录进度，达到条件后更新is_completed
7. 排行榜自动更新：通过触发器或应用逻辑在技能币余额变化时更新排行榜
8. 员工权限分级：通过permission_level字段实现不同级别的管理权限 
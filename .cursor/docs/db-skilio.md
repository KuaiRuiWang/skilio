# Database Schema Documentation

## Tables

### achievements
- **Description**: 成就定义表
- **Columns**:
  - `id` bigint UNSIGNED NOT NULL COMMENT '成就ID'
  - `name` varchar(50) NOT NULL COMMENT '成就名称'
  - `icon_url` varchar(512) NOT NULL DEFAULT 'default_icon.png' COMMENT '图标路径'
  - `description` text NULL COMMENT '详细描述'
  - `unlock_conditions` int NOT NULL COMMENT '成就完成条件'
  - `skillcoin_reward` int NOT NULL COMMENT '奖励技能币'
  - `status` int NOT NULL DEFAULT 1 COMMENT '启用状态'
  - `created_at` datetime NULL DEFAULT CURRENT_TIMESTAMP
  - `updated_at` datetime NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
- **Indexes**:
  - PRIMARY KEY (`id`)
  - UNIQUE INDEX `idx_unique_name`(`name`)

### admin_operation_logs
- **Description**: 管理员操作日志
- **Columns**:
  - `id` bigint NOT NULL COMMENT '日志ID（雪花算法）'
  - `admin_id` bigint NOT NULL COMMENT '管理员ID'
  - `admin_name` varchar(50) NOT NULL COMMENT '管理员名称'
  - `admin_avatar` varchar(255) NULL COMMENT '管理员头像'
  - `operation_type` varchar(20) NOT NULL COMMENT '操作类型(add/edit/delete/login/import/export/system)'
  - `type_name` varchar(20) NOT NULL COMMENT '操作类型名称'
  - `operation_module` varchar(50) NOT NULL COMMENT '操作模块'
  - `operation_content` varchar(500) NOT NULL COMMENT '操作内容'
  - `ip_address` varchar(50) NULL COMMENT 'IP地址'
  - `operation_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '操作时间'
  - `request_params` text NULL COMMENT '请求参数'
  - `response_result` text NULL COMMENT '响应结果'
- **Indexes**:
  - PRIMARY KEY (`id`)
  - INDEX `idx_admin_id`(`admin_id`)
  - INDEX `idx_operation_time`(`operation_time`)
  - INDEX `idx_operation_type`(`operation_type`)
  - INDEX `idx_operation_module`(`operation_module`)

### area
- **Description**: (No description provided)
- **Columns**:
  - `id` mediumint UNSIGNED NULL
  - `name` varchar(60) NULL
  - `pid` mediumint UNSIGNED NULL

### chat_message
- **Description**: 未读消息暂存表
- **Columns**:
  - `id` bigint NOT NULL COMMENT '主键'
  - `session_id` bigint NULL COMMENT '获取会话id'
  - `user_id` bigint NULL COMMENT '发送方id'
  - `to_user_id` bigint NULL COMMENT '接收方id'
  - `message` text NULL COMMENT '发送的消息'
  - `create_time` datetime NULL COMMENT '创建时间'
- **Indexes**:
  - PRIMARY KEY (`id`)

### chat_sessions
- **Description**: 聊天会话主表
- **Columns**:
  - `id` bigint UNSIGNED NOT NULL COMMENT '会话ID'
  - `orders_id` bigint NULL COMMENT '会话关联订单'
  - `course_id` bigint NOT NULL COMMENT '关联课程ID'
  - `user_buy_id` bigint NOT NULL COMMENT '买方用户ID'
  - `user_sell_id` bigint NOT NULL COMMENT '卖方用户ID'
  - `last_message` varchar(500) NULL COMMENT '最后消息内容'
  - `update_time` datetime NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '最后更新时间'
  - `chat_history` json NULL COMMENT '全量对话记录'
- **Indexes**:
  - PRIMARY KEY (`id`)
  - INDEX `idx_course`(`course_id`)
  - INDEX `idx_user_buy`(`user_buy_id`)
  - INDEX `idx_user_sell`(`user_sell_id`)

### city
- **Description**: (No description provided)
- **Columns**:
  - `id` mediumint UNSIGNED NULL
  - `name` varchar(60) NULL
  - `pid` mediumint UNSIGNED NULL

### employee
- **Description**: 员工信息表，存储账号、权限及基础信息
- **Columns**:
  - `id` bigint NOT NULL COMMENT '主键ID'
  - `username` varchar(255) NOT NULL COMMENT '用户名（唯一，用于登录）'
  - `name` varchar(255) NOT NULL COMMENT '员工姓名'
  - `password` varchar(500) NOT NULL COMMENT '加密后的密码（哈希值）'
  - `phone` varchar(20) NULL COMMENT '手机号（唯一，允许NULL）'
  - `email` varchar(255) NULL COMMENT '邮箱（唯一，允许NULL）'
  - `sex` enum('男','女','其他') NULL COMMENT '性别：男/女/其他'
  - `status` tinyint NOT NULL DEFAULT 1 COMMENT '账号状态：0-停用, 1-启用'
  - `permission_level` tinyint NOT NULL COMMENT '权限等级：0-超级管理员, 1-普通管理员, 2-员工（示例，按业务定义）'
  - `create_time` datetime NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间（自动填充）'
  - `update_time` datetime NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '最后更新时间（自动更新）'
  - `create_user` bigint NULL COMMENT '创建人ID（引用本表id，允许NULL表示系统创建）'
  - `update_user` bigint NULL COMMENT '最后更新人ID（引用本表id，允许NULL）'
- **Indexes**:
  - PRIMARY KEY (`id`)
  - UNIQUE INDEX `username`(`username`)
  - UNIQUE INDEX `phone`(`phone`)
  - UNIQUE INDEX `email`(`email`)
  - INDEX `idx_phone`(`phone`)
  - INDEX `idx_email`(`email`)
  - INDEX `idx_name`(`name`)
  - INDEX `create_user`(`create_user`)
  - INDEX `update_user`(`update_user`)

### leaderboard
- **Description**: 用户技能资产排行榜
- **Columns**:
  - `id` bigint NOT NULL COMMENT '主键ID，唯一标识一条排行榜记录'
  - `user_id` bigint NOT NULL COMMENT '用户ID（逻辑外键，关联用户表），每个用户唯一对应一条记录'
  - `teach_count` int NOT NULL DEFAULT 0 COMMENT '教授课程数量，非负数'
  - `learn_count` int NOT NULL DEFAULT 0 COMMENT '学习课程数量，非负数'
  - `skill_count` int NOT NULL DEFAULT 0 COMMENT '已认证的技能数量，非负数'
  - `skillcoin_balance` decimal(10, 2) NOT NULL DEFAULT 0.00 COMMENT '技能币实时余额（非负数），用于排名计算'
  - `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '最后更新时间，自动维护'
- **Indexes**:
  - PRIMARY KEY (`id`)
  - UNIQUE INDEX `user_id`(`user_id`)

### orders
- **Description**: 订单表：记录用户预约及支付信息
- **Columns**:
  - `id` bigint UNSIGNED NOT NULL COMMENT '自增主键'
  - `course_id` bigint UNSIGNED NOT NULL COMMENT '课程ID，关联课程表'
  - `user_buy_id` bigint UNSIGNED NOT NULL COMMENT '买方用户ID，关联用户表'
  - `user_sell_id` bigint UNSIGNED NOT NULL COMMENT '卖方用户ID，关联用户表'
  - `total_amount` decimal(10, 2) UNSIGNED NOT NULL COMMENT '总金额（单位：币）'
  - `transaction_method` varchar(50) NOT NULL COMMENT '支付方式（如：微信支付）'
  - `status` varchar(20) NOT NULL COMMENT '订单状态(进行中,已完成)'
  - `create_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP COMMENT '订单创建时间'
  - `update_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '订单更新时间'
- **Indexes**:
  - PRIMARY KEY (`id`)
  - INDEX `idx_course_id`(`course_id`)
  - INDEX `idx_user_buy_id`(`user_buy_id`)
  - INDEX `idx_user_sell_id`(`user_sell_id`)
  - INDEX `idx_status`(`status`)

### province
- **Description**: (No description provided)
- **Columns**:
  - `id` mediumint UNSIGNED NULL
  - `name` varchar(30) NULL

### skill_categories
- **Description**: 支持多级分类的技能分类表
- **Columns**:
  - `id` bigint UNSIGNED NOT NULL
  - `category_name` varchar(255) NOT NULL
  - `status` tinyint(1) NOT NULL DEFAULT 1 COMMENT 'true-启用, false-禁用'
  - `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
  - `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
- **Indexes**:
  - PRIMARY KEY (`id`)

### skill_courses
- **Description**: 存储技能课程详细信息
- **Columns**:
  - `id` bigint UNSIGNED NOT NULL
  - `user_id` bigint NOT NULL COMMENT '关联用户表主键'
  - `category_id` bigint NOT NULL COMMENT '关联技能分类表主键'
  - `type` int NOT NULL COMMENT '课程类型（0为想学，1为想教）'
  - `course_name` varchar(255) NOT NULL COMMENT '技能课程名称'
  - `image_url` varchar(1024) NULL COMMENT '封面图,允许无封面图'
  - `description` text NULL
  - `skillcoin_price` decimal(10, 2) NOT NULL
  - `status` int NOT NULL DEFAULT 0 COMMENT '状态：0表示待审核，1表示审核通过'
  - `view_count` int NULL DEFAULT 0 COMMENT '浏览次数'
  - `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
  - `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
- **Indexes**:
  - PRIMARY KEY (`id`)
  - INDEX `idx_user_category`(`user_id`, `category_id`)
  - INDEX `idx_view_count`(`view_count`)

### skill_learn
- **Description**: 记录用户学习需求，用于匹配教学服务和展示热门内容
- **Columns**:
  - `id` bigint UNSIGNED NOT NULL COMMENT '主键，自增'
  - `user_id` bigint NOT NULL COMMENT '用户ID（逻辑外键，关联用户表）'
  - `category_id` bigint NOT NULL COMMENT '技能分类ID（逻辑外键，关联技能分类表）'
  - `course_name` varchar(255) NOT NULL COMMENT '技能课程名称（如"想学习吉他弹唱入门"）'
  - `description` text NOT NULL COMMENT '学习需求描述（目标/基础等信息）'
  - `image_url` varchar(1024) NOT NULL COMMENT '技能url'
  - `skillcoin_price` decimal(10, 2) NOT NULL COMMENT '技能币价格（支持两位小数）'
  - `status` int NOT NULL DEFAULT 0 COMMENT '状态：0表示待审核，1表示审核通过'
  - `create_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
  - `update_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
- **Indexes**:
  - PRIMARY KEY (`id`)
  - INDEX `idx_user_id`(`user_id`)
  - INDEX `idx_category_id`(`category_id`)
  - INDEX `idx_status`(`status`)

### skill_teach
- **Description**: 存储用户发布的技能教学信息，支持平台展示和交易匹配
- **Columns**:
  - `id` bigint UNSIGNED NOT NULL COMMENT '主键，自增'
  - `user_id` bigint NOT NULL COMMENT '用户ID（逻辑外键，关联用户表）'
  - `category_id` bigint NOT NULL COMMENT '技能分类ID（逻辑外键，关联技能分类表）'
  - `course_name` varchar(255) NOT NULL COMMENT '技能课程名称（如"吉他弹唱入门"）'
  - `description` text NOT NULL COMMENT '详细描述（教学内容、方式、适合人群等）'
  - `image_url` varchar(1024) NULL COMMENT '课程封面图URL'
  - `skillcoin_price` decimal(10, 2) NOT NULL COMMENT '技能币价格（支持两位小数）'
  - `status` int NOT NULL DEFAULT 0 COMMENT '状态：0表示待审核，1表示审核通过'
  - `create_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
  - `update_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
- **Indexes**:
  - PRIMARY KEY (`id`)
  - INDEX `idx_user_id`(`user_id`)
  - INDEX `idx_category_id`(`category_id`)

### skill_user_behavior_log
- **Description**: 用户行为日志表
- **Columns**:
  - `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键ID'
  - `user_id` bigint NOT NULL COMMENT '用户ID'
  - `target_id` bigint NOT NULL COMMENT '目标ID（如课程ID）'
  - `target_type` varchar(50) NOT NULL COMMENT '目标类型（course, skill等）'
  - `behavior_type` varchar(50) NOT NULL COMMENT '行为类型（view-浏览, favorite-收藏, contact-联系）'
  - `create_time` datetime NOT NULL COMMENT '创建时间'
  - `count` int NULL DEFAULT 1 COMMENT '交互次数'
- **Indexes**:
  - PRIMARY KEY (`id`)
  - INDEX `idx_user_id`(`user_id`)
  - INDEX `idx_target_id`(`target_id`)
  - INDEX `idx_behavior_type`(`behavior_type`)
  - INDEX `idx_user_behavior`(`user_id`, `target_id`, `behavior_type`)

### skillcoin_balances
- **Description**: 用户技能币余额账户
- **Columns**:
  - `id` bigint NOT NULL COMMENT '主键ID，唯一标识一条余额记录'
  - `user_id` bigint NOT NULL COMMENT '用户ID（逻辑外键，关联用户表），每个用户唯一对应一个账户'
  - `skillcoin_balance` decimal(10, 2) NOT NULL DEFAULT 0.00 COMMENT '技能币实时余额（非负数）'
  - `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '账户创建时间'
  - `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '最后更新时间，自动维护'
- **Indexes**:
  - PRIMARY KEY (`id`)
  - UNIQUE INDEX `user_id`(`user_id`)

### skillcoin_records
- **Description**: 技能币交易明细记录
- **Columns**:
  - `id` bigint NOT NULL COMMENT '主键ID，唯一标识一条交易记录'
  - `account_id` bigint NOT NULL COMMENT '账户ID（逻辑外键，关联技能币余额表），表示交易所属账户'
  - `transaction_type` varchar(50) NOT NULL COMMENT '交易类型：充值/消费/提现/奖励/教学收入'
  - `transaction_amount` decimal(10, 2) NOT NULL COMMENT '交易金额（正数表示收入，负数表示支出）'
  - `transaction_method` varchar(30) NULL COMMENT '支付方式（仅充值/提现时非空）'
  - `transaction_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '交易发生时间'
  - `transaction_description` text NULL COMMENT '交易描述（如"购买课程《Python入门》"）'
- **Indexes**:
  - PRIMARY KEY (`id`)

### street
- **Description**: (No description provided)
- **Columns**:
  - `id` mediumint UNSIGNED NULL
  - `name` varchar(60) NULL
  - `pid` mediumint UNSIGNED NULL

### transactions
- **Description**: (No description provided)
- **Columns**:
  - `id` bigint UNSIGNED NOT NULL
  - `type` enum('充值','提现','退款') NULL
  - `user_id` bigint NOT NULL
  - `amount` decimal(10, 2) NULL
  - `payment_method` varchar(50) NULL
  - `status` enum('已完成','处理中') NULL
  - `created_at` datetime NULL
  - `completed_at` datetime NULL
  - `description` text NULL
  - `is_refund` tinyint(1) NULL DEFAULT 0
- **Indexes**:
  - PRIMARY KEY (`id`)

### user
- **Description**: 用户表（存储用户核心信息）
- **Columns**:
  - `id` bigint UNSIGNED NOT NULL COMMENT '主键ID'
  - `openid` varchar(255) NULL COMMENT '微信开放ID'
  - `name` varchar(100) NOT NULL COMMENT '真实姓名'
  - `username` varchar(50) NOT NULL COMMENT '平台唯一昵称'
  - `phone` varchar(20) NULL COMMENT '加密手机号'
  - `email` varchar(255) NULL COMMENT '加密邮箱'
  - `password` varchar(255) NOT NULL COMMENT '加密密码'
  - `sex` varchar(10) NULL COMMENT '性别'
  - `id_number` varchar(255) NULL COMMENT '加密身份证号'
  - `avatar_url` varchar(512) NULL COMMENT '头像云存储路径'
  - `bio` varchar(200) NULL COMMENT '简介内容'
  - `location` varchar(50) NULL COMMENT '地理位置'
  - `personal_url` varchar(512) NULL COMMENT '个人主页URL'
  - `status` enum('active','pending_deletion','deleted') NOT NULL DEFAULT 'active' COMMENT '账号状态'
  - `last_online` bigint NULL COMMENT '最后在线时间戳'
  - `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '注册时间'
  - `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '最后更新时间'
- **Indexes**:
  - PRIMARY KEY (`id`)
  - UNIQUE INDEX `username`(`username`)
  - UNIQUE INDEX `openid`(`openid`)
  - UNIQUE INDEX `phone`(`phone`)
  - UNIQUE INDEX `email`(`email`)
  - INDEX `idx_status`(`status`)
  - INDEX `idx_online`(`last_online`)

### user_achievements
- **Description**: 用户成就进度表
- **Columns**:
  - `id` bigint UNSIGNED NOT NULL COMMENT '用户成就ID'
  - `user_id` bigint UNSIGNED NOT NULL COMMENT '用户ID'
  - `achievement_id` bigint UNSIGNED NOT NULL COMMENT '成就ID'
  - `is_completed` int UNSIGNED NULL DEFAULT 0 COMMENT '是否完成(默认为0否 1是)'
  - `completion_progress` int UNSIGNED NULL DEFAULT 0 COMMENT '当前进度(默认为0)'
- **Indexes**:
  - PRIMARY KEY (`id`)

### user_agreements
- **Description**: 用户协议记录表（合规性保障）
- **Columns**:
  - `id` bigint UNSIGNED NOT NULL
  - `user_id` bigint UNSIGNED NOT NULL COMMENT '关联用户ID'
  - `agreement_version` varchar(50) NOT NULL COMMENT '协议版本号'
  - `privacy_policy_version` varchar(50) NOT NULL COMMENT '隐私政策版本'
  - `accept_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '接受时间'
- **Indexes**:
  - PRIMARY KEY (`id`)
  - INDEX `idx_user_versions`(`user_id`, `agreement_version`, `privacy_policy_version`)

### user_on
- **Description**: 用户登入状态表
- **Columns**:
  - `id` bigint NOT NULL COMMENT '主键'
  - `user_id` bigint NOT NULL COMMENT '用户ID'
  - `status` int NULL COMMENT '登入状态（0:为下线,1:为下线）'
  - `last_time` datetime NULL COMMENT '最后一次登入时间'
- **Indexes**:
  - PRIMARY KEY (`id`)

### verification_codes
- **Description**: 验证码表（支持双通道验证）
- **Columns**:
  - `id` bigint UNSIGNED NOT NULL
  - `phone` varchar(20) NULL COMMENT '接收手机号'
  - `email` varchar(255) NULL COMMENT '接收邮箱'
  - `verification_code` varchar(20) NOT NULL COMMENT '6位数字验证码'
  - `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
  - `expires_time` datetime NOT NULL COMMENT '过期时间'
- **Indexes**:
  - PRIMARY KEY (`id`)
  - INDEX `idx_phone_code`(`phone`, `verification_code`)
  - INDEX `idx_email_code`(`email`, `verification_code`)
  - INDEX `idx_expires`(`expires_time`)

### video
- **Description**: (No description provided)
- **Columns**:
  - `id` bigint NOT NULL COMMENT '视频ID'
  - `meeting_id` bigint NOT NULL COMMENT '会议ID'
  - `host_id` bigint NOT NULL COMMENT '主持人ID'
  - `videoKey` varchar(80) NULL
  - `lecturer_id` bigint NOT NULL COMMENT '学习者ID'
  - `orders_id` bigint NOT NULL COMMENT '订单ID'
  - `start_time` datetime NULL
  - `end_time` datetime NULL COMMENT '结束时间'
- **Indexes**:
  - PRIMARY KEY (`id`)
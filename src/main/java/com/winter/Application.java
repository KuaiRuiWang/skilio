package com.winter;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.web.servlet.ServletComponentScan;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.annotation.EnableScheduling;

/**
 * 视频会议系统应用程序启动类
 * 
 * 本应用是一个基于WebRTC技术的P2P视频会议系统，提供以下核心功能：
 * 1. 多人视频会议创建与加入
 * 2. 实时音视频通信
 * 3. WebRTC信令服务
 * 4. 会议权限管理
 * 
 * 技术栈：
 * - Spring Boot: 应用框架
 * - WebSocket: 实时通信
 * - JWT: 用户认证
 * - MyBatis Plus: 数据库操作
 * 
 * @author admin
 */
@SpringBootApplication
@ServletComponentScan // 启用Servlet组件扫描，支持使用注解配置Servlet
@EnableScheduling // 启用定时任务支持
@EnableAsync // 启用异步方法支持
public class Application {

	/**
	 * 应用程序入口点
	 * 
	 * @param args 命令行参数
	 */
	public static void main(String[] args) {
		SpringApplication.run(Application.class, args);
		System.out.println("-----------Application start success!-------------------");
	}
}

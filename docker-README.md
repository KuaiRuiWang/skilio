# Skilio Docker 部署指南

本项目包含Docker部署相关的配置文件，用于快速搭建Skilio应用及其依赖的服务环境。

## 文件说明

- `Dockerfile`: 用于构建Skilio应用的Docker镜像
- `docker-compose.yml`: 用于编排Skilio应用及其依赖服务（MySQL、Redis、Elasticsearch、RabbitMQ、MinIO）
- `.dockerignore`: 指定构建Docker镜像时要排除的文件

## 环境要求

- Docker 19.03.0+
- Docker Compose 1.27.0+

## 快速开始

### 1. 使用Docker Compose部署（推荐）

一键启动所有服务：

```bash
# 构建并启动所有服务
docker-compose up -d

# 查看服务状态
docker-compose ps

# 查看应用日志
docker-compose logs -f app
```

### 2. 单独构建和运行Skilio应用

如果您想单独构建和运行Skilio应用：

```bash
# 构建Docker镜像
docker build -t skilio-app .

# 运行容器
docker run -p 8080:8080 -e SPRING_PROFILES_ACTIVE=dev skilio-app
```

## 环境变量配置

您可以在`docker-compose.yml`文件中配置环境变量，也可以在运行容器时通过`-e`参数指定环境变量，例如：

```bash
docker run -p 8080:8080 -e SPRING_PROFILES_ACTIVE=prod -e SPRING_DATASOURCE_URL=jdbc:mysql://your-mysql-host:3306/skilio skilio-app
```

## 访问服务

- Skilio应用: http://localhost:8080
- MinIO控制台: http://localhost:9001 (用户名: minioadmin, 密码: minioadmin)
- RabbitMQ管理界面: http://localhost:15672 (用户名: guest, 密码: guest)
- Elasticsearch: http://localhost:9200

## 数据持久化

所有服务的数据通过Docker volumes进行持久化存储，即使容器删除后，数据仍然保留。

## 常见问题

### Elasticsearch启动失败

如果Elasticsearch启动失败，可能是由于系统内存不足或者权限问题。尝试以下解决方法：

```bash
# 在宿主机上执行
sudo sysctl -w vm.max_map_count=262144
```

### 应用无法连接到依赖服务

确保在`docker-compose.yml`中配置的服务名称与应用配置文件中的主机名称一致。在Docker网络中，服务名称即为主机名。 
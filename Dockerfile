FROM maven:3.8.5-openjdk-17 AS build
WORKDIR /app
COPY pom.xml .
# 下载所有依赖，但不构建
RUN mvn dependency:go-offline -B
# 复制源代码
COPY src ./src
# 构建应用
RUN mvn package -DskipTests

# 使用轻量级的JDK基础镜像
FROM eclipse-temurin:17-jre
WORKDIR /app
# 从构建阶段复制构建好的JAR文件
COPY --from=build /app/target/*.jar app.jar
# 定义环境变量，可在容器启动时覆盖
ENV SPRING_PROFILES_ACTIVE=dev
# 暴露应用端口
EXPOSE 8080
# 设置容器启动命令
ENTRYPOINT ["java", "-jar", "/app/app.jar"] 
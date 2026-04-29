package com.example.sports;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * 高校运动会管理系统 - 主启动类
 * 
 * 这个类是程序的入口点
 * @SpringBootApplication 注解告诉 Spring Boot 这是一个 Spring Boot 应用
 */
@SpringBootApplication
public class UniversitySportsSystemApplication {

    public static void main(String[] args) {
        // SpringApplication.run 方法会启动 Spring Boot 应用
        // 它会：
        // 1. 创建 Spring 容器
        // 2. 加载所有配置
        // 3. 启动内嵌的 Tomcat 服务器
        // 4. 运行应用程序
        SpringApplication.run(UniversitySportsSystemApplication.class, args);
        
        System.out.println("========================================");
        System.out.println("   高校运动会管理系统启动成功！");
        System.out.println("   访问地址：http://localhost:8080");
        System.out.println("========================================");
    }
}

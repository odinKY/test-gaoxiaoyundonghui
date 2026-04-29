package com.example.sports;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

public class TestPassword {
    public static void main(String[] args) {
        PasswordEncoder encoder = new BCryptPasswordEncoder();
        
        // 数据库中当前的密码哈希
        String dbPassword = "$2a$10$4NqX7z8F9vH2kL5mP6nR3sT1uV0wY8bA9cD7eG6hI5jK4lM3nO2pQ";
        
        // 测试的明文密码
        String rawPassword = "admin123";
        
        System.out.println("测试密码验证:");
        System.out.println("====================");
        System.out.println("数据库密码：" + dbPassword);
        System.out.println("输入密码：" + rawPassword);
        System.out.println("验证结果：" + encoder.matches(rawPassword, dbPassword));
        
        // 生成一个新的有效密码
        String newPassword = encoder.encode("admin123");
        System.out.println("\n新生成的密码哈希：" + newPassword);
        System.out.println("新密码验证：" + encoder.matches("admin123", newPassword));
    }
}

package com.example.sports;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordEncoderTest {
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        
        // 生成测试账号的密码
        String adminPassword = encoder.encode("admin123");
        String studentPassword = encoder.encode("student123");
        String refereePassword = encoder.encode("referee123");
        
        System.out.println("BCrypt 加密结果:");
        System.out.println("================");
        System.out.println("admin123 -> " + adminPassword);
        System.out.println("student123 -> " + studentPassword);
        System.out.println("referee123 -> " + refereePassword);
        
        // 验证密码
        System.out.println("\n验证密码:");
        System.out.println("================");
        System.out.println("admin123 matches: " + encoder.matches("admin123", adminPassword));
        System.out.println("student123 matches: " + encoder.matches("student123", studentPassword));
        System.out.println("referee123 matches: " + encoder.matches("referee123", refereePassword));
    }
}

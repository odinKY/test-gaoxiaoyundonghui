package com.example.sports;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class GenerateBCrypt {
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        
        // 生成 admin123 的 BCrypt 密码
        String encoded = encoder.encode("admin123");
        
        System.out.println("========== BCrypt 密码生成器 ==========");
        System.out.println("明文密码：admin123");
        System.out.println("BCrypt 密码：" + encoded);
        System.out.println("\n验证测试:");
        System.out.println("matches: " + encoder.matches("admin123", encoded));
        System.out.println("==========================================");
    }
}

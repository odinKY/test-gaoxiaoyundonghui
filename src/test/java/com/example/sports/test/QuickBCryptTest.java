package com.example.sports.test;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class QuickBCryptTest {
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        
        String rawPassword = "admin123";
        String encoded = encoder.encode(rawPassword);
        
        System.out.println("========== BCrypt 密码 ==========");
        System.out.println("明文：" + rawPassword);
        System.out.println("加密：" + encoded);
        System.out.println("验证：" + encoder.matches(rawPassword, encoded));
        System.out.println("===============================");
    }
}

package com.example.sports.config;

import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Slf4j
@Component
public class PasswordResetRunner implements CommandLineRunner {

    @Override
    public void run(String... args) {
        log.info("密码重置功能已禁用，用户密码不会被自动重置");
    }
}
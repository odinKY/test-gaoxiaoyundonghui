package com.example.sports.config;

import com.example.sports.entity.User;
import com.example.sports.repository.UserRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Component
public class PasswordResetRunner implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public PasswordResetRunner(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {
        resetAdminPassword();
        resetRefereePassword();
    }

    private void resetAdminPassword() {
        userRepository.findByUsername("admin").ifPresent(user -> {
            String newPassword = "admin123";
            user.setPassword(passwordEncoder.encode(newPassword));
            userRepository.save(user);
            log.info("管理员密码已重置为: {}", newPassword);
        });
    }

    private void resetRefereePassword() {
        userRepository.findByUsername("caipan").ifPresent(user -> {
            String newPassword = "caipan123";
            user.setPassword(passwordEncoder.encode(newPassword));
            userRepository.save(user);
            log.info("裁判员密码已重置为: {}", newPassword);
        });
    }
}
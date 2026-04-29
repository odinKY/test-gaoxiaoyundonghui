package com.example.sports.config;

import com.example.sports.entity.Role;
import com.example.sports.repository.RoleRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;

@Slf4j
@Component
public class DataMigrationRunner implements CommandLineRunner {

    private final RoleRepository roleRepository;

    private static final Map<String, String> ROLE_CODE_MIGRATION = Map.of(
            "admin", "ROLE_ADMIN",
            "student", "ROLE_STUDENT",
            "referee", "ROLE_REFEREE"
    );

    public DataMigrationRunner(RoleRepository roleRepository) {
        this.roleRepository = roleRepository;
    }

    @Override
    @Transactional
    public void run(String... args) {
        migrateRoleCodes();
    }

    private void migrateRoleCodes() {
        for (Map.Entry<String, String> entry : ROLE_CODE_MIGRATION.entrySet()) {
            String oldCode = entry.getKey();
            String newCode = entry.getValue();

            if (roleRepository.existsByRoleCode(oldCode)) {
                Role role = roleRepository.findByRoleCode(oldCode).orElse(null);
                if (role != null && !role.getRoleCode().equals(newCode)) {
                    role.setRoleCode(newCode);
                    roleRepository.save(role);
                    log.info("角色编码迁移: {} -> {}", oldCode, newCode);
                }
            }
        }
    }
}

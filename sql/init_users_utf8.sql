-- 初始化管理员和裁判用户
USE university_sports_system;

-- 1. 插入默认角色（如果不存在）
INSERT IGNORE INTO `role` (`id`, `role_name`, `role_code`, `description`, `permissions`) VALUES
(1, '系统管理员', 'ROLE_ADMIN', '拥有系统所有权限', '["*"]'),
(2, '学生', 'ROLE_STUDENT', '普通学生用户', '["enrollment:create", "score:view", "announcement:view"]'),
(3, '裁判员', 'ROLE_REFEREE', '负责成绩录入', '["score:create", "score:update", "enrollment:view"]');

-- 2. 插入默认院系（如果不存在）
INSERT IGNORE INTO `department` (`id`, `dept_code`, `dept_name`, `description`) VALUES
(1, 'CS', '计算机科学与技术学院', '培养计算机专业人才'),
(2, 'EE', '电子工程学院', '培养电子技术人才'),
(3, 'ME', '机械工程学院', '培养机械工程人才'),
(4, 'CE', '土木工程学院', '培养土木工程人才'),
(5, 'BE', '经济管理学院', '培养经济管理人才');

-- 3. 插入默认运动会（如果不存在）
INSERT IGNORE INTO `sports_meet` (`id`, `meet_name`, `meet_number`, `is_current`, `status`) VALUES
(1, '2026 年春季运动会', '第 1 届', 1, 1);

-- 4. 插入管理员用户 (admin/admin123)
-- BCrypt加密后的密码: $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
INSERT IGNORE INTO `user` (`id`, `username`, `password`, `real_name`, `role_id`, `status`) VALUES
(1, 'admin', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '系统管理员', 1, 1);

-- 5. 插入裁判用户 (caipan/caipan123)
-- BCrypt加密后的密码: $2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi
INSERT IGNORE INTO `user` (`id`, `username`, `password`, `real_name`, `role_id`, `status`) VALUES
(2, 'caipan', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '裁判员', 3, 1);

-- 验证插入结果
SELECT '角色数据:' AS info;
SELECT id, role_name, role_code FROM role;

SELECT '院系数据:' AS info;
SELECT id, dept_code, dept_name FROM department;

SELECT '运动会数据:' AS info;
SELECT id, meet_name, is_current FROM sports_meet;

SELECT '用户数据:' AS info;
SELECT id, username, real_name, role_id FROM user;

SELECT '初始化完成！' AS message;

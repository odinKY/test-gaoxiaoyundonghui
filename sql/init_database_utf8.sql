-- ============================================
-- University Sports Management System - Database Script
-- Create Date: 2026-01-05
-- ============================================

-- 1. Create Database
CREATE DATABASE IF NOT EXISTS university_sports_system 
DEFAULT CHARACTER SET utf8mb4 
DEFAULT COLLATE utf8mb4_unicode_ci;

USE university_sports_system;

-- ============================================
-- 2. Department Table
-- ============================================
DROP TABLE IF EXISTS `department`;
CREATE TABLE `department` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `dept_code` VARCHAR(20) NOT NULL UNIQUE,
  `dept_name` VARCHAR(100) NOT NULL,
  `description` VARCHAR(500),
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 3. Role Table
-- ============================================
DROP TABLE IF EXISTS `role`;
CREATE TABLE `role` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `role_name` VARCHAR(50) NOT NULL,
  `role_code` VARCHAR(50) NOT NULL UNIQUE,
  `description` VARCHAR(200),
  `permissions` TEXT,
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 4. User Table
-- ============================================
DROP TABLE IF EXISTS `user`;
CREATE TABLE `user` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `username` VARCHAR(50) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `real_name` VARCHAR(50) NOT NULL,
  `gender` TINYINT DEFAULT 1,
  `phone` VARCHAR(20),
  `email` VARCHAR(100),
  `role_id` INT NOT NULL,
  `dept_id` INT,
  `student_id` VARCHAR(20) UNIQUE,
  `status` TINYINT DEFAULT 1,
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`role_id`) REFERENCES `role`(`id`),
  FOREIGN KEY (`dept_id`) REFERENCES `department`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 5. Sports Meet Table
-- ============================================
DROP TABLE IF EXISTS `sports_meet`;
CREATE TABLE `sports_meet` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `meet_name` VARCHAR(100) NOT NULL,
  `meet_number` VARCHAR(20),
  `start_date` DATE,
  `end_date` DATE,
  `is_current` TINYINT DEFAULT 0,
  `status` TINYINT DEFAULT 1,
  `location` VARCHAR(200),
  `description` TEXT,
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 6. Sport Item Table
-- ============================================
DROP TABLE IF EXISTS `sport_item`;
CREATE TABLE `sport_item` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `item_name` VARCHAR(100) NOT NULL,
  `item_code` VARCHAR(20) NOT NULL,
  `item_type` TINYINT NOT NULL,
  `gender_limit` TINYINT DEFAULT 0,
  `sports_meet_id` INT NOT NULL,
  `rule_description` TEXT,
  `max_participants` INT,
  `has_preliminary` TINYINT DEFAULT 1,
  `has_final` TINYINT DEFAULT 1,
  `scoring_rule` VARCHAR(500),
  `status` TINYINT DEFAULT 1,
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`sports_meet_id`) REFERENCES `sports_meet`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 7. Enrollment Table
-- ============================================
DROP TABLE IF EXISTS `enrollment`;
CREATE TABLE `enrollment` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `student_id` INT NOT NULL,
  `item_id` INT NOT NULL,
  `team_id` INT,
  `enroll_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `audit_status` TINYINT DEFAULT 0,
  `audit_user_id` INT,
  `audit_time` DATETIME,
  `audit_remark` VARCHAR(500),
  `competition_number` VARCHAR(20),
  `status` TINYINT DEFAULT 1,
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`student_id`) REFERENCES `user`(`id`),
  FOREIGN KEY (`item_id`) REFERENCES `sport_item`(`id`),
  FOREIGN KEY (`audit_user_id`) REFERENCES `user`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 8. Score Table
-- ============================================
DROP TABLE IF EXISTS `score`;
CREATE TABLE `score` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `enrollment_id` INT NOT NULL,
  `item_id` INT NOT NULL,
  `score_value` DECIMAL(10,2),
  `score_text` VARCHAR(50),
  `rank` INT,
  `stage` TINYINT NOT NULL,
  `group_num` INT,
  `referee_id` INT,
  `input_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `verify_status` TINYINT DEFAULT 0,
  `remark` VARCHAR(500),
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`enrollment_id`) REFERENCES `enrollment`(`id`),
  FOREIGN KEY (`item_id`) REFERENCES `sport_item`(`id`),
  FOREIGN KEY (`referee_id`) REFERENCES `user`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 9. Announcement Table
-- ============================================
DROP TABLE IF EXISTS `announcement`;
CREATE TABLE `announcement` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `title` VARCHAR(200) NOT NULL,
  `content` TEXT NOT NULL,
  `publisher_id` INT NOT NULL,
  `publish_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `is_top` TINYINT DEFAULT 0,
  `is_important` TINYINT DEFAULT 0,
  `view_count` INT DEFAULT 0,
  `status` TINYINT DEFAULT 1,
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`publisher_id`) REFERENCES `user`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 10. Permission Table
-- ============================================
DROP TABLE IF EXISTS `permission`;
CREATE TABLE `permission` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `perm_name` VARCHAR(100) NOT NULL,
  `perm_code` VARCHAR(100) NOT NULL UNIQUE,
  `module` VARCHAR(50),
  `description` VARCHAR(200),
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 11. Insert Default Data
-- ============================================

-- Insert default roles
INSERT INTO `role` (`role_name`, `role_code`, `description`, `permissions`) VALUES
('Administrator', 'ROLE_ADMIN', 'System administrator with all permissions', '["*"]'),
('Student', 'ROLE_STUDENT', 'Regular student user', '["enrollment:create", "score:view", "announcement:view"]'),
('Referee', 'ROLE_REFEREE', 'Responsible for score entry', '["score:create", "score:update", "enrollment:view"]');

-- Insert default departments
INSERT INTO `department` (`dept_code`, `dept_name`, `description`) VALUES
('CS', 'School of Computer Science and Technology', 'Computer science and technology'),
('EE', 'School of Electronic Engineering', 'Electronic engineering'),
('ME', 'School of Mechanical Engineering', 'Mechanical engineering'),
('CE', 'School of Civil Engineering', 'Civil engineering'),
('BE', 'School of Economics and Management', 'Economics and management');

-- Insert default admin account (password: admin123)
INSERT INTO `user` (`username`, `password`, `real_name`, `role_id`, `status`) VALUES
('admin', '$2a$10$ScOZJt.yKcoBjnpf.E5KfOk3sPs4XE5j7C9HlN9tFhMGqUSyYNQg2', 'System Administrator', 1, 1);

-- Insert default sports meet
INSERT INTO `sports_meet` (`meet_name`, `meet_number`, `is_current`, `status`) VALUES
('2026 Spring Sports Meeting', '1st', 1, 1);

-- ============================================
-- 12. Create Views
-- ============================================

-- User role view
CREATE OR REPLACE VIEW v_user_role AS
SELECT 
  u.*,
  r.role_name,
  r.role_code,
  d.dept_name
FROM user u
LEFT JOIN role r ON u.role_id = r.id
LEFT JOIN department d ON u.dept_id = d.id;

-- Score detail view
CREATE OR REPLACE VIEW v_score_detail AS
SELECT 
  s.id AS score_id,
  s.score_value,
  s.rank,
  s.stage,
  u.real_name AS student_name,
  u.student_id,
  si.item_name,
  si.item_type,
  sm.meet_name
FROM score s
LEFT JOIN enrollment e ON s.enrollment_id = e.id
LEFT JOIN user u ON e.student_id = u.id
LEFT JOIN sport_item si ON s.item_id = si.id
LEFT JOIN sports_meet sm ON si.sports_meet_id = sm.id;

-- ============================================
-- Database initialization complete
-- ============================================

SELECT 'Database initialized successfully!' AS message;

-- ============================================
-- 高校运动会管理系统 - 数据库初始化脚本
-- 创建时间：2026-01-05
-- ============================================

-- 1. 创建数据库
CREATE DATABASE IF NOT EXISTS university_sports_system 
DEFAULT CHARACTER SET utf8mb4 
DEFAULT COLLATE utf8mb4_unicode_ci;

-- 使用数据库
USE university_sports_system;

-- ============================================
-- 2. 创建院系表
-- ============================================
DROP TABLE IF EXISTS `department`;
CREATE TABLE `department` (
  `id` INT PRIMARY KEY AUTO_INCREMENT COMMENT '院系 ID',
  `dept_code` VARCHAR(20) NOT NULL UNIQUE COMMENT '院系代码',
  `dept_name` VARCHAR(100) NOT NULL COMMENT '院系名称',
  `description` VARCHAR(500) COMMENT '描述',
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='院系表';

-- ============================================
-- 3. 创建角色表
-- ============================================
DROP TABLE IF EXISTS `role`;
CREATE TABLE `role` (
  `id` INT PRIMARY KEY AUTO_INCREMENT COMMENT '角色 ID',
  `role_name` VARCHAR(50) NOT NULL COMMENT '角色名称',
  `role_code` VARCHAR(50) NOT NULL UNIQUE COMMENT '角色编码 (admin/student/referee)',
  `description` VARCHAR(200) COMMENT '角色描述',
  `permissions` TEXT COMMENT '权限列表 (JSON 格式)',
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='角色表';

-- ============================================
-- 4. 创建用户表
-- ============================================
DROP TABLE IF EXISTS `user`;
CREATE TABLE `user` (
  `id` INT PRIMARY KEY AUTO_INCREMENT COMMENT '用户 ID',
  `username` VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名（登录账号）',
  `password` VARCHAR(255) NOT NULL COMMENT '密码（加密存储）',
  `real_name` VARCHAR(50) NOT NULL COMMENT '真实姓名',
  `gender` TINYINT DEFAULT 1 COMMENT '性别 (1:男 2:女)',
  `phone` VARCHAR(20) COMMENT '手机号',
  `email` VARCHAR(100) COMMENT '邮箱',
  `role_id` INT NOT NULL COMMENT '角色 ID',
  `dept_id` INT COMMENT '院系 ID',
  `student_id` VARCHAR(20) UNIQUE COMMENT '学号（学生专用）',
  `status` TINYINT DEFAULT 1 COMMENT '状态 (1:正常 0:禁用)',
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`role_id`) REFERENCES `role`(`id`),
  FOREIGN KEY (`dept_id`) REFERENCES `department`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

-- ============================================
-- 5. 创建运动会表
-- ============================================
DROP TABLE IF EXISTS `sports_meet`;
CREATE TABLE `sports_meet` (
  `id` INT PRIMARY KEY AUTO_INCREMENT COMMENT '运动会 ID',
  `meet_name` VARCHAR(100) NOT NULL COMMENT '运动会名称',
  `meet_number` VARCHAR(20) COMMENT '届数（如：第 1 届）',
  `start_date` DATE COMMENT '开始日期',
  `end_date` DATE COMMENT '结束日期',
  `is_current` TINYINT DEFAULT 0 COMMENT '是否当前届 (1:是 0:否)',
  `status` TINYINT DEFAULT 1 COMMENT '状态 (1:未开始 2:进行中 3:已结束)',
  `location` VARCHAR(200) COMMENT '举办地点',
  `description` TEXT COMMENT '描述',
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='运动会表';

-- ============================================
-- 6. 创建运动项目表
-- ============================================
DROP TABLE IF EXISTS `sport_item`;
CREATE TABLE `sport_item` (
  `id` INT PRIMARY KEY AUTO_INCREMENT COMMENT '项目 ID',
  `item_name` VARCHAR(100) NOT NULL COMMENT '项目名称',
  `item_code` VARCHAR(20) NOT NULL COMMENT '项目代码',
  `item_type` TINYINT NOT NULL COMMENT '类型 (1:个人项目 2:团体项目)',
  `gender_limit` TINYINT DEFAULT 0 COMMENT '性别限制 (0:不限 1:男 2:女)',
  `sports_meet_id` INT NOT NULL COMMENT '所属运动会 ID',
  `rule_description` TEXT COMMENT '比赛规则',
  `max_participants` INT COMMENT '最大参赛人数',
  `has_preliminary` TINYINT DEFAULT 1 COMMENT '是否有预赛 (1:有 0:无)',
  `has_final` TINYINT DEFAULT 1 COMMENT '是否有决赛 (1:有 0:无)',
  `scoring_rule` VARCHAR(500) COMMENT '计分规则',
  `sort_direction` VARCHAR(4) DEFAULT 'DESC' COMMENT '排名排序方向 (ASC:升序-径赛 DESC:降序-田赛)',
  `status` TINYINT DEFAULT 1 COMMENT '状态 (1:启用 0:禁用)',
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`sports_meet_id`) REFERENCES `sports_meet`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='运动项目表';

-- ============================================
-- 7. 创建报名表
-- ============================================
DROP TABLE IF EXISTS `enrollment`;
CREATE TABLE `enrollment` (
  `id` INT PRIMARY KEY AUTO_INCREMENT COMMENT '报名 ID',
  `student_id` INT NOT NULL COMMENT '学生 ID',
  `item_id` INT NOT NULL COMMENT '项目 ID',
  `team_id` INT COMMENT '团队 ID（团体项目使用）',
  `enroll_time` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '报名时间',
  `audit_status` TINYINT DEFAULT 0 COMMENT '审核状态 (0:待审核 1:通过 2:拒绝)',
  `audit_user_id` INT COMMENT '审核人 ID',
  `audit_time` DATETIME COMMENT '审核时间',
  `audit_remark` VARCHAR(500) COMMENT '审核备注',
  `competition_number` VARCHAR(20) COMMENT '参赛号码',
  `status` TINYINT DEFAULT 1 COMMENT '状态 (1:有效 0:取消)',
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`student_id`) REFERENCES `user`(`id`),
  FOREIGN KEY (`item_id`) REFERENCES `sport_item`(`id`),
  FOREIGN KEY (`audit_user_id`) REFERENCES `user`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='报名表';

-- ============================================
-- 8. 创建成绩表
-- ============================================
DROP TABLE IF EXISTS `score`;
CREATE TABLE `score` (
  `id` INT PRIMARY KEY AUTO_INCREMENT COMMENT '成绩 ID',
  `enrollment_id` INT NOT NULL COMMENT '报名 ID',
  `item_id` INT NOT NULL COMMENT '项目 ID',
  `score_value` DECIMAL(10,2) COMMENT '分数（径赛用时间，田赛用分数）',
  `score_text` VARCHAR(50) COMMENT '成绩文本（如："11.23 秒"）',
  `rank` INT COMMENT '排名',
  `stage` TINYINT NOT NULL COMMENT '阶段 (1:预赛 2:复赛 3:半决赛 4:决赛)',
  `group_num` INT COMMENT '组次',
  `referee_id` INT COMMENT '录入裁判 ID',
  `input_time` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '录入时间',
  `verify_status` TINYINT DEFAULT 0 COMMENT '核实状态 (0:待核实 1:已核实 2:已修改)',
  `remark` VARCHAR(500) COMMENT '备注',
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`enrollment_id`) REFERENCES `enrollment`(`id`),
  FOREIGN KEY (`item_id`) REFERENCES `sport_item`(`id`),
  FOREIGN KEY (`referee_id`) REFERENCES `user`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='成绩表';

-- ============================================
-- 9. 创建公告表
-- ============================================
DROP TABLE IF EXISTS `announcement`;
CREATE TABLE `announcement` (
  `id` INT PRIMARY KEY AUTO_INCREMENT COMMENT '公告 ID',
  `title` VARCHAR(200) NOT NULL COMMENT '标题',
  `content` TEXT NOT NULL COMMENT '内容',
  `publisher_id` INT NOT NULL COMMENT '发布人 ID',
  `publish_time` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '发布时间',
  `is_top` TINYINT DEFAULT 0 COMMENT '是否置顶 (1:是 0:否)',
  `is_important` TINYINT DEFAULT 0 COMMENT '是否重要 (1:是 0:否)',
  `view_count` INT DEFAULT 0 COMMENT '查看次数',
  `status` TINYINT DEFAULT 1 COMMENT '状态 (1:发布 0:下架)',
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`publisher_id`) REFERENCES `user`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='公告表';

-- ============================================
-- 10. 创建裁判运动会关联表
-- ============================================
DROP TABLE IF EXISTS `referee_sports_meet`;
CREATE TABLE `referee_sports_meet` (
  `id` INT PRIMARY KEY AUTO_INCREMENT COMMENT 'ID',
  `user_id` INT NOT NULL COMMENT '裁判 ID',
  `sports_meet_id` INT NOT NULL COMMENT '运动会 ID',
  `status` TINYINT DEFAULT 1 COMMENT '状态 (1:有效 0:无效)',
  FOREIGN KEY (`user_id`) REFERENCES `user`(`id`),
  FOREIGN KEY (`sports_meet_id`) REFERENCES `sports_meet`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='裁判运动会关联表';

-- ============================================
-- 11.5 创建队伍表
-- ============================================
DROP TABLE IF EXISTS `team`;
CREATE TABLE `team` (
  `id` INT PRIMARY KEY AUTO_INCREMENT COMMENT 'ID',
  `team_name` VARCHAR(100) NOT NULL COMMENT '队伍名称',
  `item_id` INT NOT NULL COMMENT '项目 ID',
  `dept_id` INT COMMENT '院系 ID',
  `status` TINYINT DEFAULT 1 COMMENT '状态 (1:有效 0:无效)',
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`item_id`) REFERENCES `sport_item`(`id`),
  FOREIGN KEY (`dept_id`) REFERENCES `department`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='队伍表';

-- ============================================
-- 12. 创建权限表
-- ============================================
DROP TABLE IF EXISTS `permission`;
CREATE TABLE `permission` (
  `id` INT PRIMARY KEY AUTO_INCREMENT COMMENT '权限 ID',
  `perm_name` VARCHAR(100) NOT NULL COMMENT '权限名称',
  `perm_code` VARCHAR(100) NOT NULL UNIQUE COMMENT '权限编码',
  `module` VARCHAR(50) COMMENT '所属模块',
  `description` VARCHAR(200) COMMENT '描述',
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='权限表';

-- ============================================
-- 13. 插入基础数据
-- ============================================

-- 插入默认角色
INSERT INTO `role` (`role_name`, `role_code`, `description`, `permissions`) VALUES
('系统管理员', 'ROLE_ADMIN', '拥有系统所有权限', '["*"]'),
('学生', 'ROLE_STUDENT', '普通学生用户', '["enrollment:create", "score:view", "announcement:view"]'),
('裁判员', 'ROLE_REFEREE', '负责成绩录入', '["score:create", "score:update", "enrollment:view"]');

-- 插入默认院系
INSERT INTO `department` (`dept_code`, `dept_name`, `description`) VALUES
('CS', '计算机科学与技术学院', '培养计算机专业人才'),
('EE', '电子工程学院', '培养电子技术人才'),
('ME', '机械工程学院', '培养机械工程人才'),
('CE', '土木工程学院', '培养土木工程人才'),
('BE', '经济管理学院', '培养经济管理人才');

-- 插入默认管理员账号（密码：admin123）
-- 注意：实际项目中密码需要加密存储
INSERT INTO `user` (`username`, `password`, `real_name`, `role_id`, `status`) VALUES
('admin', 'admin123', '系统管理员', 1, 1);

-- 插入默认运动会
INSERT INTO `sports_meet` (`meet_name`, `meet_number`, `is_current`, `status`) VALUES
('2026 年春季运动会', '第 1 届', 1, 1);

-- ============================================
-- 14. 创建视图和索引（优化查询性能）
-- ============================================

-- 创建用户角色视图
CREATE OR REPLACE VIEW v_user_role AS
SELECT 
  u.*,
  r.role_name,
  r.role_code,
  d.dept_name
FROM user u
LEFT JOIN role r ON u.role_id = r.id
LEFT JOIN department d ON u.dept_id = d.id;

-- 创建成绩查询视图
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
-- 数据库初始化完成
-- ============================================

SELECT '数据库初始化成功！' AS message;

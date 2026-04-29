-- Batch insert 10 student users
INSERT INTO `user` (`username`, `password`, `real_name`, `gender`, `phone`, `email`, `student_id`, `status`, `role_id`, `create_time`, `update_time`)
VALUES
('student1', 'student123', 'Zhang San', 1, '13800138001', 'student1@example.com', '20230001', 1, 3, NOW(), NOW()),
('student2', 'student123', 'Li Si', 1, '13800138002', 'student2@example.com', '20230002', 1, 3, NOW(), NOW()),
('student3', 'student123', 'Wang Wu', 1, '13800138003', 'student3@example.com', '20230003', 1, 3, NOW(), NOW()),
('student4', 'student123', 'Zhao Liu', 1, '13800138004', 'student4@example.com', '20230004', 1, 3, NOW(), NOW()),
('student5', 'student123', 'Sun Qi', 1, '13800138005', 'student5@example.com', '20230005', 1, 3, NOW(), NOW()),
('student6', 'student123', 'Zhou Ba', 2, '13800138006', 'student6@example.com', '20230006', 1, 3, NOW(), NOW()),
('student7', 'student123', 'Wu Jiu', 2, '13800138007', 'student7@example.com', '20230007', 1, 3, NOW(), NOW()),
('student8', 'student123', 'Zheng Shi', 2, '13800138008', 'student8@example.com', '20230008', 1, 3, NOW(), NOW()),
('student9', 'student123', 'Wang Shiyi', 1, '13800138009', 'student9@example.com', '20230009', 1, 3, NOW(), NOW()),
('student10', 'student123', 'Li Shier', 2, '13800138010', 'student10@example.com', '20230010', 1, 3, NOW(), NOW());

-- View insertion results
SELECT id, username, real_name, student_id, status, role_id FROM `user` WHERE role_id = 3 ORDER BY id DESC LIMIT 10;
-- ============================================
-- 视图1: 用户角色视图 (v_user_role)
-- 用途: 整合用户信息、角色名称、角色编码、院系名称
-- ============================================

DROP VIEW IF EXISTS v_user_role;

CREATE VIEW v_user_role AS
SELECT
    u.id AS user_id,
    u.username,
    u.real_name,
    u.gender,
    u.phone,
    u.email,
    u.student_id,
    u.status AS user_status,
    u.create_time AS user_create_time,
    u.update_time AS user_update_time,
    r.id AS role_id,
    r.role_name,
    r.role_code,
    r.description AS role_description,
    d.id AS dept_id,
    d.dept_code,
    d.dept_name,
    d.description AS dept_description
FROM user u
LEFT JOIN role r ON u.role_id = r.id
LEFT JOIN department d ON u.dept_id = d.id;


-- ============================================
-- 视图2: 成绩明细视图 (v_score_detail)
-- 用途: 整合成绩、学生信息、项目信息、运动会信息
-- ============================================

DROP VIEW IF EXISTS v_score_detail;

CREATE VIEW v_score_detail AS
SELECT
    s.id AS score_id,
    s.score_value,
    s.score_text,
    s.rank,
    s.stage,
    s.group_num,
    s.input_time,
    s.verify_status,
    s.remark,
    e.id AS enrollment_id,
    e.enroll_time,
    e.competition_number,
    e.audit_status,
    e.status AS enrollment_status,
    u.id AS student_id,
    u.username AS student_username,
    u.real_name AS student_name,
    u.gender AS student_gender,
    u.student_id AS student_no,
    u.phone AS student_phone,
    si.id AS item_id,
    si.item_name,
    si.item_code,
    si.item_type,
    si.gender_limit,
    sm.id AS sports_meet_id,
    sm.meet_name,
    sm.meet_number,
    sm.start_date,
    sm.end_date,
    sm.status AS sports_meet_status,
    r.id AS referee_id,
    r.username AS referee_username,
    r.real_name AS referee_name,
    t.id AS team_id,
    t.team_name,
    d.id AS team_dept_id,
    d.dept_name AS team_dept_name
FROM score s
LEFT JOIN enrollment e ON s.enrollment_id = e.id
LEFT JOIN user u ON e.student_id = u.id
LEFT JOIN sport_item si ON s.item_id = si.id
LEFT JOIN sports_meet sm ON si.sports_meet_id = sm.id
LEFT JOIN user r ON s.referee_id = r.id
LEFT JOIN team t ON e.team_id = t.id
LEFT JOIN department d ON t.dept_id = d.id;

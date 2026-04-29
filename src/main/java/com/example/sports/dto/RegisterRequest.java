package com.example.sports.dto;

import lombok.Data;

/**
 * 注册请求 DTO
 */
@Data
public class RegisterRequest {

    /**
     * 用户名
     */
    private String username;

    /**
     * 密码
     */
    private String password;

    /**
     * 真实姓名
     */
    private String realName;

    /**
     * 角色 ID
     */
    private Integer roleId;

    /**
     * 院系 ID
     */
    private Integer deptId;

    /**
     * 学号（学生专用）
     */
    private String studentId;

    /**
     * 手机号
     */
    private String phone;

    /**
     * 邮箱
     */
    private String email;

    /**
     * 性别 (1:男 2:女)
     */
    private Integer gender;
}

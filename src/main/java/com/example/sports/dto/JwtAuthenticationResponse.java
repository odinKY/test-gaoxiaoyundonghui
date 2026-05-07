package com.example.sports.dto;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class JwtAuthenticationResponse {
    private String token;
    private String type = "Bearer";
    private String username;
    private Integer userId;
    private String roleCode;
    private String roleName;
    private String realName;
    private String studentId;
    private String email;
    private String phone;
    private Integer deptId;
    private String deptName;

    public JwtAuthenticationResponse(String token, String username, Integer userId, String roleCode, String roleName) {
        this.token = token;
        this.username = username;
        this.userId = userId;
        this.roleCode = roleCode;
        this.roleName = roleName;
    }
}

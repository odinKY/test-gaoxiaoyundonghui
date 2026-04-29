package com.example.sports.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class UserDTO {

    private Integer id;
    private String username;

    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String password;

    private String realName;
    private Integer gender;
    private String phone;
    private String email;
    private String studentId;
    private Integer status;

    // 角色信息
    private Integer roleId;
    private String roleName;
    private String roleCode;

    // 院系信息
    private Integer deptId;
    private String deptName;

    private LocalDateTime createTime;
    private LocalDateTime updateTime;
}

package com.example.sports.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class TeamDTO {

    private Integer id;
    private String teamName;
    private Integer itemId;
    private String itemName;
    private Integer deptId;
    private String deptName;
    private Integer memberCount;
    private Integer status;
    private LocalDateTime createTime;
}

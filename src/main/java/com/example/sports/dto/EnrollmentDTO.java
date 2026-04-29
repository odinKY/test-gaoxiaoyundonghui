package com.example.sports.dto;

import lombok.Data;
import java.time.LocalDateTime;

/**
 * 报名信息 DTO
 */
@Data
public class EnrollmentDTO {

    private Integer id;
    private Integer studentId;
    private String studentName;
    private String studentNumber;
    private Integer itemId;
    private String itemName;
    private Integer itemType;
    private Integer teamId;
    private String teamName;
    private Integer auditStatus;
    private String auditRemark;
    private String competitionNumber;
    private Integer status;
    private LocalDateTime enrollmentTime;
    private Integer sportsMeetId;
    private String sportsMeetName;
    private LocalDateTime auditTime;
    private String auditUserName;
    private Boolean hasScore;
}

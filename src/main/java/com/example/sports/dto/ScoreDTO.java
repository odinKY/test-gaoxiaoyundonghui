package com.example.sports.dto;

import lombok.Data;

import java.math.BigDecimal;

/**
 * 成绩信息 DTO
 */
@Data
public class ScoreDTO {

    private Integer id;
    private Integer enrollmentId;
    private Integer itemId;
    private String itemName;
    private Integer sportsMeetId;
    private String sportsMeetName;
    private Integer studentId;
    private String studentName;
    private Integer teamId;
    private String teamName;
    private BigDecimal scoreValue;
    private String scoreText;
    private Integer rank;
    private Integer teamRank;
    private Integer stage;
    private Integer groupNum;
    private Integer refereeId;
    private String verifyStatus;
    private String remark;
    private Integer itemType;
}

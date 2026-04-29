package com.example.sports.entity;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

/**
 * 运动项目实体类
 */
@Data
@Entity
@Table(name = "sport_item")
public class SportItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    @Column(name = "item_name", nullable = false, length = 100)
    private String itemName;

    @Column(name = "item_code", nullable = false, length = 20)
    private String itemCode;

    @Column(name = "item_type", nullable = false)
    private Integer itemType; // 1:个人项目 2:团体项目

    @Column(name = "gender_limit")
    private Integer genderLimit = 0; // 0:不限 1:男 2:女

    @Column(name = "team_size")
    private Integer teamSize; // 团体项目每队人数，由管理员设置

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sports_meet_id", nullable = false)
    private SportsMeet sportsMeet;

    @Column(name = "rule_description", columnDefinition = "TEXT")
    private String ruleDescription;

    @Column(name = "max_participants")
    private Integer maxParticipants;

    @Column(name = "has_preliminary")
    private Integer hasPreliminary = 1; // 1:有预赛 0:无

    @Column(name = "has_final")
    private Integer hasFinal = 1; // 1:有决赛 0:无

    @Column(name = "scoring_rule", length = 500)
    private String scoringRule;

    @Column(name = "sort_direction", length = 4)
    private String sortDirection = "ASC";

    @Column(name = "status")
    private Integer status = 1; // 1:启用 0:禁用

    @CreationTimestamp
    @Column(name = "create_time", updatable = false)
    private LocalDateTime createTime;

    @UpdateTimestamp
    @Column(name = "update_time")
    private LocalDateTime updateTime;
}

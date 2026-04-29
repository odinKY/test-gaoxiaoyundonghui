package com.example.sports.entity;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

/**
 * 报名实体类
 */
@Data
@Entity
@Table(name = "enrollment")
public class Enrollment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    private User student;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "item_id", nullable = false)
    private SportItem sportItem;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "team_id")
    private Team team;

    @Column(name = "enroll_time")
    @CreationTimestamp
    private LocalDateTime enrollTime;

    @Column(name = "audit_status")
    private Integer auditStatus = 0; // 0:待审核 1:通过 2:拒绝

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "audit_user_id")
    private User auditUser;

    @Column(name = "audit_time")
    private LocalDateTime auditTime;

    @Column(name = "audit_remark", length = 500)
    private String auditRemark;

    @Column(name = "competition_number", length = 20)
    private String competitionNumber; // 参赛号码

    @Column(name = "status")
    private Integer status = 1; // 1:有效 0:取消

    @CreationTimestamp
    @Column(name = "create_time", updatable = false)
    private LocalDateTime createTime;

    @UpdateTimestamp
    @Column(name = "update_time")
    private LocalDateTime updateTime;
}

package com.example.sports.entity;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * 成绩实体类
 */
@Data
@Entity
@Table(name = "score")
public class Score {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "enrollment_id", nullable = false)
    private Enrollment enrollment;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "item_id", nullable = false)
    private SportItem sportItem;

    @Column(name = "score_value", precision = 10, scale = 2)
    private BigDecimal scoreValue; // 分数（径赛用时间，田赛用分数）

    @Column(name = "score_text", length = 50)
    private String scoreText; // 成绩文本（如："11.23 秒"）

    @Column(name = "ranking")
    private Integer rank; // 个人排名

    @Column(name = "team_rank")
    private Integer teamRank; // 团队排名（团体项目）

    @Column(name = "stage", nullable = false)
    private Integer stage; // 1:预赛 2:决赛

    @Column(name = "group_num")
    private Integer groupNum; // 组次

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "referee_id")
    private User referee; // 录入裁判

    @Column(name = "input_time")
    @CreationTimestamp
    private LocalDateTime inputTime;

    @Column(name = "verify_status")
    private Integer verifyStatus = 0; // 0:待核实 1:已核实 2:已修改

    @Column(name = "remark", length = 500)
    private String remark;

    @CreationTimestamp
    @Column(name = "create_time", updatable = false)
    private LocalDateTime createTime;

    @UpdateTimestamp
    @Column(name = "update_time")
    private LocalDateTime updateTime;
}

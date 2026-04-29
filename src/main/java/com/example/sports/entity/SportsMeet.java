package com.example.sports.entity;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * 运动会实体类
 */
@Data
@Entity
@Table(name = "sports_meet")
public class SportsMeet {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    @Column(name = "meet_name", nullable = false, length = 100)
    private String meetName;

    @Column(name = "meet_number", length = 20)
    private String meetNumber; // 届数（如：第 1 届）

    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "end_date")
    private LocalDate endDate;

    @Column(name = "is_current")
    private Integer isCurrent = 0; // 1:是 0:否

    @Column(name = "status")
    private Integer status = 1; // 1:未开始 2:进行中 3:已结束

    @Column(name = "location", length = 200)
    private String location;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @CreationTimestamp
    @Column(name = "create_time", updatable = false)
    private LocalDateTime createTime;

    @UpdateTimestamp
    @Column(name = "update_time")
    private LocalDateTime updateTime;
}

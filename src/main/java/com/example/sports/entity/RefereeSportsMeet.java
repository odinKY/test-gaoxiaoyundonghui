package com.example.sports.entity;

import jakarta.persistence.*;
import lombok.Data;

/**
 * 裁判运动会关联实体类
 * 用于存储裁判可以管理的运动会
 */
@Data
@Entity
@Table(name = "referee_sports_meet")
public class RefereeSportsMeet {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sports_meet_id", nullable = false)
    private SportsMeet sportsMeet;

    @Column(name = "status")
    private Integer status = 1; // 1:有效 0:无效
}

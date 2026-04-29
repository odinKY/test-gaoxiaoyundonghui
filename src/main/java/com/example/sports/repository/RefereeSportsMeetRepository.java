package com.example.sports.repository;

import com.example.sports.entity.RefereeSportsMeet;
import com.example.sports.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

/**
 * 裁判运动会关联Repository
 */
public interface RefereeSportsMeetRepository extends JpaRepository<RefereeSportsMeet, Integer> {

    /**
     * 根据裁判ID获取其管理的运动会列表
     */
    List<RefereeSportsMeet> findByUserIdAndStatus(Integer userId, Integer status);

    /**
     * 检查裁判是否有权限管理指定运动会
     */
    @Query("SELECT COUNT(*) > 0 FROM RefereeSportsMeet rsm WHERE rsm.user = :user AND rsm.sportsMeet.id = :sportsMeetId AND rsm.status = 1")
    boolean existsByUserAndSportsMeetIdAndStatus(@Param("user") User user, @Param("sportsMeetId") Integer sportsMeetId);

    /**
     * 根据裁判ID和运动会ID删除关联
     */
    void deleteByUserIdAndSportsMeetId(Integer userId, Integer sportsMeetId);
}

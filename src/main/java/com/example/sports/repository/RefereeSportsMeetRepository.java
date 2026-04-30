package com.example.sports.repository;

import com.example.sports.entity.RefereeSportsMeet;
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
    @Query("SELECT COUNT(*) > 0 FROM RefereeSportsMeet rsm WHERE rsm.user.id = :userId AND rsm.sportsMeet.id = :sportsMeetId AND rsm.status = 1")
    boolean existsByUserIdAndSportsMeetIdAndStatus(@Param("userId") Integer userId, @Param("sportsMeetId") Integer sportsMeetId);

    /**
     * 根据裁判ID和运动会ID删除关联
     */
    void deleteByUserIdAndSportsMeetId(Integer userId, Integer sportsMeetId);

    /**
     * 根据运动会ID查询裁判关联
     */
    List<RefereeSportsMeet> findBySportsMeetId(Integer sportsMeetId);

    /**
     * 根据运动会ID删除裁判关联
     */
    void deleteBySportsMeetId(Integer sportsMeetId);

    /**
     * 根据用户ID查询裁判关联
     */
    List<RefereeSportsMeet> findByUserId(Integer userId);

    /**
     * 根据用户ID删除裁判关联
     */
    void deleteByUserId(Integer userId);
}

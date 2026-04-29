package com.example.sports.repository;

import com.example.sports.entity.SportItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 运动项目数据访问接口
 */
@Repository
public interface SportItemRepository extends JpaRepository<SportItem, Integer> {

    /**
     * 根据运动会 ID 查询项目列表
     */
    List<SportItem> findBySportsMeetId(Integer sportsMeetId);

    /**
     * 根据项目类型查询（个人/团体）
     */
    List<SportItem> findByItemType(Integer itemType);

    /**
     * 根据运动会 ID 和项目类型查询
     */
    List<SportItem> findBySportsMeetIdAndItemType(Integer sportsMeetId, Integer itemType);

    /**
     * 根据状态查询项目列表
     */
    List<SportItem> findByStatus(Integer status);

    /**
     * 检查项目代码是否存在
     */
    boolean existsByItemCode(String itemCode);
}

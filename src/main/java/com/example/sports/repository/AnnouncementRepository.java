package com.example.sports.repository;

import com.example.sports.entity.Announcement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 公告数据访问接口
 */
@Repository
public interface AnnouncementRepository extends JpaRepository<Announcement, Integer> {

    /**
     * 查询所有发布的公告（按发布时间和置顶排序）
     */
    List<Announcement> findByStatusOrderByIsTopDescPublishTimeDesc(Integer status);

    /**
     * 查询所有公告（按发布时间排序）
     */
    List<Announcement> findAllByOrderByIsTopDescPublishTimeDesc();

    /**
     * 根据发布者 ID 查询公告
     */
    List<Announcement> findByPublisherId(Integer publisherId);
}

package com.example.sports.service;

import com.example.sports.entity.Announcement;

import java.util.List;

/**
 * 公告服务接口
 */
public interface AnnouncementService {

    /**
     * 获取所有公告
     */
    List<Announcement> getAllAnnouncements();

    /**
     * 获取已发布的公告
     */
    List<Announcement> getPublishedAnnouncements();

    /**
     * 根据 ID 获取公告
     */
    Announcement getAnnouncementById(Integer id);

    /**
     * 创建公告
     */
    Announcement createAnnouncement(Announcement announcement);

    /**
     * 更新公告
     */
    Announcement updateAnnouncement(Integer id, Announcement announcement);

    /**
     * 删除公告
     */
    void deleteAnnouncement(Integer id);
}

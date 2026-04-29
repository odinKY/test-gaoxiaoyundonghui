package com.example.sports.service.impl;

import com.example.sports.entity.Announcement;
import com.example.sports.entity.User;
import com.example.sports.repository.AnnouncementRepository;
import com.example.sports.repository.UserRepository;
import com.example.sports.service.AnnouncementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * 公告服务实现类
 */
@Service
public class AnnouncementServiceImpl implements AnnouncementService {

    @Autowired
    private AnnouncementRepository announcementRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public List<Announcement> getAllAnnouncements() {
        return announcementRepository.findAllByOrderByIsTopDescPublishTimeDesc();
    }

    @Override
    public List<Announcement> getPublishedAnnouncements() {
        return announcementRepository.findByStatusOrderByIsTopDescPublishTimeDesc(1);
    }

    @Override
    @Transactional
    public Announcement getAnnouncementById(Integer id) {
        Announcement announcement = announcementRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("公告不存在"));
        announcement.setViewCount(announcement.getViewCount() == null ? 1 : announcement.getViewCount() + 1);
        announcementRepository.save(announcement);
        return announcement;
    }

    @Override
    @Transactional
    public Announcement createAnnouncement(Announcement announcement) {
        // 获取当前登录用户
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User publisher = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("用户不存在"));
        
        // 设置发布者
        announcement.setPublisher(publisher);
        
        return announcementRepository.save(announcement);
    }

    @Override
    @Transactional
    public Announcement updateAnnouncement(Integer id, Announcement announcement) {
        Announcement existing = announcementRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("公告不存在"));

        existing.setTitle(announcement.getTitle());
        existing.setContent(announcement.getContent());
        existing.setIsTop(announcement.getIsTop());
        existing.setIsImportant(announcement.getIsImportant());
        existing.setStatus(announcement.getStatus());

        return announcementRepository.save(existing);
    }

    @Override
    @Transactional
    public void deleteAnnouncement(Integer id) {
        if (!announcementRepository.existsById(id)) {
            throw new RuntimeException("公告不存在");
        }
        announcementRepository.deleteById(id);
    }
}

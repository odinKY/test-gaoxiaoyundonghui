package com.example.sports.service;

import com.example.sports.entity.SportItem;

import java.util.List;

/**
 * 运动项目服务接口
 */
public interface SportItemService {

    /**
     * 获取所有项目
     */
    List<SportItem> getAllItems();

    /**
     * 根据运动会 ID 获取项目
     */
    List<SportItem> getItemsByMeetId(Integer meetId);

    /**
     * 根据 ID 获取项目
     */
    SportItem getItemById(Integer id);

    /**
     * 创建项目
     */
    SportItem createItem(SportItem item);

    /**
     * 更新项目
     */
    SportItem updateItem(Integer id, SportItem item);

    /**
     * 删除项目
     */
    void deleteItem(Integer id);
}

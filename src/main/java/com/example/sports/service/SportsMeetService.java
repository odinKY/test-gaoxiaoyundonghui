package com.example.sports.service;

import com.example.sports.entity.SportsMeet;

import java.util.List;

/**
 * 运动会服务接口
 */
public interface SportsMeetService {

    /**
     * 获取所有运动会
     */
    List<SportsMeet> getAllMeets();

    /**
     * 根据 ID 获取运动会
     */
    SportsMeet getMeetById(Integer id);

    /**
     * 创建运动会
     */
    SportsMeet createMeet(SportsMeet meet);

    /**
     * 更新运动会
     */
    SportsMeet updateMeet(Integer id, SportsMeet meet);

    /**
     * 删除运动会
     */
    void deleteMeet(Integer id);

    /**
     * 设置为当前届
     */
    SportsMeet setCurrentMeet(Integer id);

    /**
     * 获取当前届运动会
     */
    SportsMeet getCurrentMeet();
}

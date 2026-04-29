package com.example.sports.service;

import com.example.sports.entity.RefereeSportsMeet;
import com.example.sports.entity.User;

import java.util.List;

/**
 * 裁判运动会关联服务
 */
public interface RefereeSportsMeetService {

    /**
     * 为裁判分配运动会权限
     */
    RefereeSportsMeet assignSportsMeetToReferee(Integer userId, Integer sportsMeetId);

    /**
     * 移除裁判的运动会权限
     */
    void removeSportsMeetFromReferee(Integer userId, Integer sportsMeetId);

    /**
     * 获取裁判管理的运动会列表
     */
    List<RefereeSportsMeet> getRefereeSportsMeets(Integer userId);

    /**
     * 检查裁判是否有权限管理指定运动会
     */
    boolean hasPermission(User user, Integer sportsMeetId);
}

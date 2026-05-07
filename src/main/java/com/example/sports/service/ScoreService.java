package com.example.sports.service;

import com.example.sports.dto.ScoreDTO;
import com.example.sports.entity.Score;

import java.util.List;

/**
 * 成绩服务接口
 */
public interface ScoreService {

    /**
     * 获取所有成绩
     */
    List<ScoreDTO> getAllScores();

    /**
     * 按条件获取成绩
     */
    List<ScoreDTO> getAllScores(Integer sportsMeetId, Integer sportItemId, Integer studentId, String keyword);

    /**
     * 录入成绩
     */
    ScoreDTO inputScore(ScoreDTO scoreDTO);

    /**
     * 更新成绩
     */
    ScoreDTO updateScore(Integer id, ScoreDTO scoreDTO);

    /**
     * 获取我的成绩
     */
    List<ScoreDTO> getMyScores(Integer studentId);

    /**
     * 获取项目的所有成绩
     */
    List<ScoreDTO> getScoresByItemId(Integer itemId);

    /**
     * 获取项目指定阶段的成绩
     */
    List<ScoreDTO> getScoresByItemIdAndStage(Integer itemId, Integer stage);

    /**
     * 计算排名
     */
    void calculateRanking(Integer itemId, Integer stage);

    /**
     * 计算团队排名
     */
    void calculateTeamRanking(Integer itemId, Integer stage);

    /**
     * 删除成绩
     */
    void deleteScore(Integer id);

    Score getScoreById(Integer id);
}

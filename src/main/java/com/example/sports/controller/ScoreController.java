package com.example.sports.controller;

import com.example.sports.dto.Result;
import com.example.sports.dto.ScoreDTO;
import com.example.sports.entity.Score;
import com.example.sports.entity.SportItem;
import com.example.sports.entity.User;
import com.example.sports.repository.SportItemRepository;
import com.example.sports.repository.UserRepository;
import com.example.sports.service.RefereeSportsMeetService;
import com.example.sports.service.ScoreService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/scores")
public class ScoreController {

    @Autowired
    private ScoreService scoreService;

    @Autowired
    private RefereeSportsMeetService refereeSportsMeetService;

    @Autowired
    private SportItemRepository sportItemRepository;

    @Autowired
    private UserRepository userRepository;

    private User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("用户不存在"));
    }

    @GetMapping
    public Result<List<ScoreDTO>> getAllScores(
            @RequestParam(required = false) Integer sportsMeetId,
            @RequestParam(required = false) Integer sportItemId,
            @RequestParam(required = false) Integer studentId,
            @RequestParam(required = false) String keyword) {
        List<ScoreDTO> scores = scoreService.getAllScores(sportsMeetId, sportItemId, studentId, keyword);
        return Result.success(scores);
    }

    @PostMapping
    public Result<ScoreDTO> inputScore(@RequestBody ScoreDTO scoreDTO) {
        try {
            User currentUser = getCurrentUser();

            if ("ROLE_REFEREE".equals(currentUser.getRole().getRoleCode())) {
                if (!refereeSportsMeetService.hasPermission(currentUser, scoreDTO.getSportsMeetId())) {
                    return Result.error(403, "无权限录入该运动会的成绩");
                }
            }

            scoreDTO.setRefereeId(currentUser.getId());
            ScoreDTO created = scoreService.inputScore(scoreDTO);
            return Result.success("成绩录入成功", created);
        } catch (Exception e) {
            return Result.error(500, "成绩录入失败: " + e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public Result<ScoreDTO> updateScore(@PathVariable Integer id, @RequestBody ScoreDTO scoreDTO) {
        try {
            User currentUser = getCurrentUser();

            if ("ROLE_REFEREE".equals(currentUser.getRole().getRoleCode())) {
                if (!refereeSportsMeetService.hasPermission(currentUser, scoreDTO.getSportsMeetId())) {
                    return Result.error(403, "无权限更新该运动会的成绩");
                }
            }

            ScoreDTO updated = scoreService.updateScore(id, scoreDTO);
            return Result.success("成绩更新成功", updated);
        } catch (Exception e) {
            return Result.error(500, "成绩更新失败: " + e.getMessage());
        }
    }

    @GetMapping("/my")
    public Result<List<ScoreDTO>> getMyScores(@RequestParam Integer studentId) {
        List<ScoreDTO> scores = scoreService.getMyScores(studentId);
        return Result.success(scores);
    }

    @GetMapping("/item/{itemId}")
    public Result<List<ScoreDTO>> getScoresByItemId(@PathVariable Integer itemId) {
        List<ScoreDTO> scores = scoreService.getScoresByItemId(itemId);
        return Result.success(scores);
    }

    @GetMapping("/item/{itemId}/stage/{stage}")
    public Result<List<ScoreDTO>> getScoresByItemIdAndStage(
            @PathVariable Integer itemId,
            @PathVariable Integer stage) {
        List<ScoreDTO> scores = scoreService.getScoresByItemIdAndStage(itemId, stage);
        return Result.success(scores);
    }

    @PostMapping("/item/{itemId}/stage/{stage}/ranking")
    public Result<Void> calculateRanking(
            @PathVariable Integer itemId,
            @PathVariable Integer stage) {
        try {
            User currentUser = getCurrentUser();

            if ("ROLE_REFEREE".equals(currentUser.getRole().getRoleCode())) {
                SportItem item = sportItemRepository.findById(itemId).orElse(null);
                if (item != null && !refereeSportsMeetService.hasPermission(currentUser, item.getSportsMeet().getId())) {
                    return Result.error(403, "无权限计算该项目的排名");
                }
            }

            scoreService.calculateRanking(itemId, stage);
            return Result.success("排名计算成功", null);
        } catch (Exception e) {
            return Result.error(500, "排名计算失败: " + e.getMessage());
        }
    }

    @GetMapping("/student")
    public Result<List<ScoreDTO>> getStudentScores() {
        List<ScoreDTO> scores = scoreService.getStudentScores();
        return Result.success(scores);
    }

    @DeleteMapping("/{id}")
    public Result<Void> deleteScore(@PathVariable Integer id) {
        try {
            User currentUser = getCurrentUser();

            if ("ROLE_REFEREE".equals(currentUser.getRole().getRoleCode())) {
                Score score = scoreService.getScoreById(id);
                if (score != null && score.getSportItem() != null && !refereeSportsMeetService.hasPermission(currentUser, score.getSportItem().getSportsMeet().getId())) {
                    return Result.error(403, "无权限删除该成绩");
                }
            }

            scoreService.deleteScore(id);
            return Result.success("成绩删除成功", null);
        } catch (Exception e) {
            return Result.error(500, "成绩删除失败: " + e.getMessage());
        }
    }
}

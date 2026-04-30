package com.example.sports.controller;

import com.example.sports.dto.Result;
import com.example.sports.dto.ScoreDTO;
import com.example.sports.entity.Score;
import com.example.sports.entity.SportItem;
import com.example.sports.entity.User;
import com.example.sports.exception.BusinessException;
import com.example.sports.repository.SportItemRepository;
import com.example.sports.repository.UserRepository;
import com.example.sports.service.RefereeSportsMeetService;
import com.example.sports.service.ScoreService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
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

    /**
     * 获取成绩列表（管理员/裁判员可查看全部，学生只能看自己的）
     */
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'REFEREE')")
    public Result<List<ScoreDTO>> getAllScores(
            @RequestParam(required = false) Integer sportsMeetId,
            @RequestParam(required = false) Integer sportItemId,
            @RequestParam(required = false) Integer studentId,
            @RequestParam(required = false) String keyword) {
        List<ScoreDTO> scores = scoreService.getAllScores(sportsMeetId, sportItemId, studentId, keyword);
        return Result.success(scores);
    }

    /**
     * 录入成绩（管理员或具有权限的裁判员）
     */
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'REFEREE')")
    public Result<ScoreDTO> inputScore(@RequestBody ScoreDTO scoreDTO) {
        User currentUser = getCurrentUser();

        if ("ROLE_REFEREE".equals(currentUser.getRole().getRoleCode())) {
            if (!refereeSportsMeetService.hasPermission(currentUser, scoreDTO.getSportsMeetId())) {
                throw new BusinessException("无权限录入该运动会的成绩");
            }
        }

        scoreDTO.setRefereeId(currentUser.getId());
        ScoreDTO created = scoreService.inputScore(scoreDTO);
        return Result.success("成绩录入成功", created);
    }

    /**
     * 更新成绩（管理员或具有权限的裁判员）
     */
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'REFEREE')")
    public Result<ScoreDTO> updateScore(@PathVariable Integer id, @RequestBody ScoreDTO scoreDTO) {
        User currentUser = getCurrentUser();

        if ("ROLE_REFEREE".equals(currentUser.getRole().getRoleCode())) {
            if (!refereeSportsMeetService.hasPermission(currentUser, scoreDTO.getSportsMeetId())) {
                throw new BusinessException("无权限更新该运动会的成绩");
            }
        }

        ScoreDTO updated = scoreService.updateScore(id, scoreDTO);
        return Result.success("成绩更新成功", updated);
    }

    /**
     * 获取当前学生的成绩（已修复 IDOR，不再接受外部 studentId）
     */
    @GetMapping("/my")
    @PreAuthorize("hasRole('STUDENT')")
    public Result<List<ScoreDTO>> getMyScores() {
        User currentUser = getCurrentUser();
        List<ScoreDTO> scores = scoreService.getMyScores(currentUser.getId());
        return Result.success(scores);
    }

    /**
     * 根据项目 ID 获取成绩（所有登录用户可查看）
     */
    @GetMapping("/item/{itemId}")
    public Result<List<ScoreDTO>> getScoresByItemId(@PathVariable Integer itemId) {
        List<ScoreDTO> scores = scoreService.getScoresByItemId(itemId);
        return Result.success(scores);
    }

    /**
     * 根据项目 ID 和阶段获取成绩（所有登录用户可查看）
     */
    @GetMapping("/item/{itemId}/stage/{stage}")
    public Result<List<ScoreDTO>> getScoresByItemIdAndStage(
            @PathVariable Integer itemId,
            @PathVariable Integer stage) {
        List<ScoreDTO> scores = scoreService.getScoresByItemIdAndStage(itemId, stage);
        return Result.success(scores);
    }

    /**
     * 计算排名（管理员或具有权限的裁判员）
     */
    @PostMapping("/item/{itemId}/stage/{stage}/ranking")
    @PreAuthorize("hasAnyRole('ADMIN', 'REFEREE')")
    public Result<Void> calculateRanking(
            @PathVariable Integer itemId,
            @PathVariable Integer stage) {
        User currentUser = getCurrentUser();

        if ("ROLE_REFEREE".equals(currentUser.getRole().getRoleCode())) {
            SportItem item = sportItemRepository.findById(itemId).orElse(null);
            if (item != null && !refereeSportsMeetService.hasPermission(currentUser, item.getSportsMeet().getId())) {
                throw new BusinessException("无权限计算该项目的排名");
            }
        }

        scoreService.calculateRanking(itemId, stage);
        return Result.success("排名计算成功", null);
    }

    /**
     * 获取当前学生的成绩列表
     */
    @GetMapping("/student")
    @PreAuthorize("hasRole('STUDENT')")
    public Result<List<ScoreDTO>> getStudentScores() {
        User currentUser = getCurrentUser();
        // 已修复：只返回当前用户的成绩
        List<ScoreDTO> scores = scoreService.getMyScores(currentUser.getId());
        return Result.success(scores);
    }

    /**
     * 删除成绩（管理员或具有权限的裁判员）
     */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'REFEREE')")
    public Result<Void> deleteScore(@PathVariable Integer id) {
        User currentUser = getCurrentUser();

        if ("ROLE_REFEREE".equals(currentUser.getRole().getRoleCode())) {
            Score score = scoreService.getScoreById(id);
            if (score != null && score.getSportItem() != null && !refereeSportsMeetService.hasPermission(currentUser, score.getSportItem().getSportsMeet().getId())) {
                throw new BusinessException("无权限删除该成绩");
            }
        }

        scoreService.deleteScore(id);
        return Result.success("成绩删除成功", null);
    }
}

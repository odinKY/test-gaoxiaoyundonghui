package com.example.sports.service.impl;

import com.example.sports.dto.ScoreDTO;
import com.example.sports.entity.Enrollment;
import com.example.sports.entity.Score;
import com.example.sports.entity.SportItem;
import com.example.sports.entity.User;
import com.example.sports.repository.EnrollmentRepository;
import com.example.sports.repository.ScoreRepository;
import com.example.sports.repository.SportItemRepository;
import com.example.sports.repository.UserRepository;
import com.example.sports.service.ScoreService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

/**
 * 成绩服务实现类
 */
@Service
public class ScoreServiceImpl implements ScoreService {

    @Autowired
    private ScoreRepository scoreRepository;

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private SportItemRepository sportItemRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public List<ScoreDTO> getAllScores() {
        List<Score> scores = scoreRepository.findAll();
        return scores.stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    public List<ScoreDTO> getAllScores(Integer sportsMeetId, Integer sportItemId, Integer studentId, String keyword) {
        List<Score> scores;
        
        if (keyword != null && !keyword.isEmpty()) {
            // 按关键词搜索
            // 实现搜索逻辑：搜索学生姓名、项目名称、运动会名称
            // 首先获取所有成绩
            List<Score> allScores = scoreRepository.findAll();
            // 然后根据关键词过滤
            scores = allScores.stream().filter(score -> {
                // 搜索学生姓名
                if (score.getEnrollment() != null && score.getEnrollment().getStudent() != null) {
                    String studentName = score.getEnrollment().getStudent().getRealName();
                    if (studentName != null && studentName.contains(keyword)) {
                        return true;
                    }
                }
                // 搜索项目名称
                if (score.getSportItem() != null) {
                    String itemName = score.getSportItem().getItemName();
                    if (itemName != null && itemName.contains(keyword)) {
                        return true;
                    }
                    // 搜索运动会名称
                    if (score.getSportItem().getSportsMeet() != null) {
                        String meetName = score.getSportItem().getSportsMeet().getMeetName();
                        if (meetName != null && meetName.contains(keyword)) {
                            return true;
                        }
                    }
                }
                return false;
            }).collect(Collectors.toList());
        } else if (studentId != null) {
            // 只按学生筛选
            scores = scoreRepository.findWithDetailsByStudentId(studentId);
        } else if (sportsMeetId != null && sportItemId != null) {
            // 按运动会和项目筛选
            // 先检查项目是否属于该运动会
            SportItem item = sportItemRepository.findById(sportItemId).orElse(null);
            if (item == null || !item.getSportsMeet().getId().equals(sportsMeetId)) {
                return new ArrayList<>();
            }
            scores = scoreRepository.findBySportItemId(sportItemId);
        } else if (sportItemId != null) {
            // 只按项目筛选
            scores = scoreRepository.findBySportItemId(sportItemId);
        } else if (sportsMeetId != null) {
            // 只按运动会筛选
            // 先获取该运动会的所有项目
            List<SportItem> items = sportItemRepository.findBySportsMeetId(sportsMeetId);
            List<Integer> itemIds = items.stream().map(SportItem::getId).collect(Collectors.toList());
            if (itemIds.isEmpty()) {
                return new ArrayList<>();
            }
            // 再获取这些项目的成绩
            scores = scoreRepository.findBySportItemIdIn(itemIds);
        } else {
            // 无筛选条件
            scores = scoreRepository.findAll();
        }
        return scores.stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public ScoreDTO inputScore(ScoreDTO scoreDTO) {
        Enrollment enrollment = enrollmentRepository.findById(scoreDTO.getEnrollmentId())
                .orElseThrow(() -> new RuntimeException("报名记录不存在"));

        if (enrollment.getAuditStatus() == null || enrollment.getAuditStatus() != 1) {
            throw new RuntimeException("报名尚未通过审核，无法录入成绩");
        }

        if (enrollment.getStatus() != null && enrollment.getStatus() == 0) {
            throw new RuntimeException("报名已取消，无法录入成绩");
        }

        Integer stage = scoreDTO.getStage();
        if (stage == null || (stage != 1 && stage != 2)) {
            throw new RuntimeException("比赛阶段无效，只支持预赛(1)和决赛(2)");
        }

        if (scoreRepository.existsByEnrollmentIdAndStage(enrollment.getId(), stage)) {
            Score existingScore = scoreRepository.findByEnrollmentIdAndStage(enrollment.getId(), stage).get(0);
            existingScore.setScoreValue(scoreDTO.getScoreValue());
            if (scoreDTO.getScoreText() != null) {
                existingScore.setScoreText(scoreDTO.getScoreText());
            }
            if (scoreDTO.getRemark() != null) {
                existingScore.setRemark(scoreDTO.getRemark());
            }
            existingScore.setVerifyStatus(2);
            Score updated = scoreRepository.save(existingScore);
            if (updated.getSportItem() != null) {
                calculateRanking(updated.getSportItem().getId(), updated.getStage());
                calculateTeamRanking(updated.getSportItem().getId(), updated.getStage());
            }
            return convertToDTO(updated);
        }

        SportItem item = enrollment.getSportItem();
        if (item == null) {
            throw new RuntimeException("项目不存在");
        }

        if (item.getHasPreliminary() != null && item.getHasPreliminary() == 0 && stage == 1) {
            throw new RuntimeException("该项目没有预赛，不能录入预赛成绩");
        }

        if (item.getHasFinal() != null && item.getHasFinal() == 0 && stage == 2) {
            throw new RuntimeException("该项目没有决赛，不能录入决赛成绩");
        }

        if (stage == 2) {
            boolean hasPreliminary = item.getHasPreliminary() == null || item.getHasPreliminary() == 1;
            if (hasPreliminary && !scoreRepository.existsByEnrollmentIdAndStage(enrollment.getId(), 1)) {
                throw new RuntimeException("必须先录入预赛成绩，才能录入决赛成绩");
            }
        }

        Score score = new Score();
        score.setEnrollment(enrollment);
        score.setSportItem(item);
        score.setScoreValue(scoreDTO.getScoreValue());
        score.setScoreText(scoreDTO.getScoreText());
        score.setStage(stage);
        score.setGroupNum(scoreDTO.getGroupNum());
        score.setRemark(scoreDTO.getRemark());
        score.setVerifyStatus(1);

        if (scoreDTO.getRefereeId() != null) {
            User referee = userRepository.findById(scoreDTO.getRefereeId()).orElse(null);
            score.setReferee(referee);
        }

        Score saved = scoreRepository.save(score);
        calculateRanking(item.getId(), stage);
        calculateTeamRanking(item.getId(), stage);
        return convertToDTO(saved);
    }

    @Override
    @Transactional
    public ScoreDTO updateScore(Integer id, ScoreDTO scoreDTO) {
        Score score = scoreRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("成绩记录不存在"));

        if (scoreDTO.getScoreValue() != null) {
            score.setScoreValue(scoreDTO.getScoreValue());
        }
        if (scoreDTO.getScoreText() != null) {
            score.setScoreText(scoreDTO.getScoreText());
        }
        if (scoreDTO.getRemark() != null) {
            score.setRemark(scoreDTO.getRemark());
        }
        score.setVerifyStatus(2);

        Score updated = scoreRepository.save(score);
        
        if (updated.getSportItem() != null) {
            calculateRanking(updated.getSportItem().getId(), updated.getStage());
            calculateTeamRanking(updated.getSportItem().getId(), updated.getStage());
        }
        
        return convertToDTO(updated);
    }

    @Override
    public List<ScoreDTO> getMyScores(Integer studentId) {
        List<Score> scores = scoreRepository.findWithDetailsByStudentId(studentId);
        return scores.stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    public List<ScoreDTO> getScoresByItemId(Integer itemId) {
        List<Score> scores = scoreRepository.findBySportItemId(itemId);
        return scores.stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    public List<ScoreDTO> getScoresByItemIdAndStage(Integer itemId, Integer stage) {
        List<Score> scores = scoreRepository.findBySportItemIdAndStage(itemId, stage);
        return scores.stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    public void calculateRanking(Integer itemId, Integer stage) {
        List<Score> scores = scoreRepository.findBySportItemIdAndStage(itemId, stage);
        
        scores = scores.stream()
                .filter(s -> s.getScoreValue() != null)
                .collect(Collectors.toList());
        
        if (scores.isEmpty()) {
            return;
        }
        
        SportItem item = sportItemRepository.findById(itemId).orElse(null);
        boolean ascending = item != null && "ASC".equalsIgnoreCase(item.getSortDirection());
        
        Comparator<Score> comparator = Comparator.comparing(Score::getScoreValue);
        if (!ascending) {
            comparator = comparator.reversed();
        }
        comparator = comparator.thenComparing(Score::getId);
        scores.sort(comparator);
        
        int rank = 1;
        int skipCount = 0;
        for (int i = 0; i < scores.size(); i++) {
            if (i > 0 && scores.get(i).getScoreValue().compareTo(scores.get(i - 1).getScoreValue()) != 0) {
                rank = rank + 1 + skipCount;
                skipCount = 0;
            } else if (i > 0) {
                skipCount++;
            }
            scores.get(i).setRank(rank);
        }
        
        scoreRepository.saveAll(scores);
    }

    @Override
    public void calculateTeamRanking(Integer itemId, Integer stage) {
        SportItem item = sportItemRepository.findById(itemId).orElse(null);
        if (item == null || item.getItemType() != 2) {
            return;
        }

        List<Score> scores = scoreRepository.findBySportItemIdAndStage(itemId, stage);
        scores = scores.stream()
                .filter(s -> s.getScoreValue() != null && s.getEnrollment() != null
                        && s.getEnrollment().getTeam() != null)
                .collect(Collectors.toList());

        if (scores.isEmpty()) {
            return;
        }

        boolean ascending = "ASC".equalsIgnoreCase(item.getSortDirection());

        java.util.Map<Integer, java.math.BigDecimal> teamScores = new java.util.HashMap<>();
        for (Score s : scores) {
            Integer teamId = s.getEnrollment().getTeam().getId();
            teamScores.merge(teamId, s.getScoreValue(),
                    ascending ? java.math.BigDecimal::min : java.math.BigDecimal::add);
        }

        java.util.Map<Integer, Integer> teamIds = new java.util.HashMap<>();
        for (Score s : scores) {
            Integer tid = s.getEnrollment().getTeam().getId();
            teamIds.put(tid, tid);
        }

        List<Integer> sortedTeams = new ArrayList<>(teamIds.keySet());
        sortedTeams.sort((a, b) -> {
            java.math.BigDecimal sa = teamScores.getOrDefault(a, java.math.BigDecimal.ZERO);
            java.math.BigDecimal sb = teamScores.getOrDefault(b, java.math.BigDecimal.ZERO);
            int cmp = sa.compareTo(sb);
            return ascending ? cmp : -cmp;
        });

        int teamRank = 1;
        int skipCount = 0;
        java.util.Map<Integer, Integer> rankMap = new java.util.HashMap<>();
        for (int i = 0; i < sortedTeams.size(); i++) {
            Integer tid = sortedTeams.get(i);
            if (i > 0) {
                java.math.BigDecimal prevScore = teamScores.get(sortedTeams.get(i - 1));
                java.math.BigDecimal currScore = teamScores.get(tid);
                if (currScore.compareTo(prevScore) != 0) {
                    teamRank = teamRank + 1 + skipCount;
                    skipCount = 0;
                } else {
                    skipCount++;
                }
            }
            rankMap.put(tid, teamRank);
        }

        for (Score s : scores) {
            s.setTeamRank(rankMap.get(s.getEnrollment().getTeam().getId()));
        }

        scoreRepository.saveAll(scores);
    }

    @Override
    public void deleteScore(Integer id) {
        Score score = scoreRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("成绩记录不存在"));
        scoreRepository.delete(score);
    }

    /**
     * 转换为 DTO
     */
    private ScoreDTO convertToDTO(Score score) {
        ScoreDTO dto = new ScoreDTO();
        dto.setId(score.getId());
        dto.setScoreValue(score.getScoreValue());
        dto.setScoreText(score.getScoreText());
        dto.setRank(score.getRank());
        dto.setTeamRank(score.getTeamRank());
        dto.setStage(score.getStage());
        dto.setGroupNum(score.getGroupNum());
        dto.setVerifyStatus(String.valueOf(score.getVerifyStatus()));
        dto.setRemark(score.getRemark());

        if (score.getReferee() != null) {
            dto.setRefereeId(score.getReferee().getId());
        }

        if (score.getEnrollment() != null) {
            dto.setEnrollmentId(score.getEnrollment().getId());
            if (score.getEnrollment().getStudent() != null) {
                dto.setStudentId(score.getEnrollment().getStudent().getId());
                dto.setStudentName(score.getEnrollment().getStudent().getRealName());
            }
            if (score.getEnrollment().getTeam() != null) {
                dto.setTeamId(score.getEnrollment().getTeam().getId());
                dto.setTeamName(score.getEnrollment().getTeam().getTeamName());
            }
        }

        if (score.getSportItem() != null) {
            dto.setItemId(score.getSportItem().getId());
            dto.setItemName(score.getSportItem().getItemName());
            dto.setItemType(score.getSportItem().getItemType());
            if (score.getSportItem().getSportsMeet() != null) {
                dto.setSportsMeetId(score.getSportItem().getSportsMeet().getId());
                dto.setSportsMeetName(score.getSportItem().getSportsMeet().getMeetName());
            }
        }

        return dto;
    }

    @Override
    public Score getScoreById(Integer id) {
        return scoreRepository.findById(id).orElse(null);
    }
}

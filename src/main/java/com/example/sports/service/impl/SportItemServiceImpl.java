package com.example.sports.service.impl;

import com.example.sports.entity.Enrollment;
import com.example.sports.entity.Score;
import com.example.sports.entity.SportItem;
import com.example.sports.entity.Team;
import com.example.sports.repository.EnrollmentRepository;
import com.example.sports.repository.ScoreRepository;
import com.example.sports.repository.SportItemRepository;
import com.example.sports.repository.TeamRepository;
import com.example.sports.service.SportItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * 运动项目服务实现类
 */
@Service
public class SportItemServiceImpl implements SportItemService {

    @Autowired
    private SportItemRepository sportItemRepository;

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private TeamRepository teamRepository;

    @Autowired
    private ScoreRepository scoreRepository;

    @Override
    public List<SportItem> getAllItems() {
        return sportItemRepository.findAll();
    }

    @Override
    public List<SportItem> getItemsByMeetId(Integer meetId) {
        return sportItemRepository.findBySportsMeetId(meetId);
    }

    @Override
    public SportItem getItemById(Integer id) {
        return sportItemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("项目不存在"));
    }

    @Override
    @Transactional
    public SportItem createItem(SportItem item) {
        // 检查项目代码是否存在
        if (sportItemRepository.existsByItemCode(item.getItemCode())) {
            throw new RuntimeException("项目代码已存在");
        }
        return sportItemRepository.save(item);
    }

    @Override
    @Transactional
    public SportItem updateItem(Integer id, SportItem item) {
        SportItem existing = sportItemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("项目不存在"));

        existing.setItemName(item.getItemName());
        existing.setItemCode(item.getItemCode());
        existing.setItemType(item.getItemType());
        existing.setGenderLimit(item.getGenderLimit());
        existing.setTeamSize(item.getTeamSize());
        existing.setMaxParticipants(item.getMaxParticipants());
        existing.setHasPreliminary(item.getHasPreliminary());
        existing.setHasFinal(item.getHasFinal());
        existing.setRuleDescription(item.getRuleDescription());
        existing.setScoringRule(item.getScoringRule());
        existing.setSortDirection(item.getSortDirection());
        existing.setStatus(item.getStatus());

        return sportItemRepository.save(existing);
    }

    @Override
    @Transactional
    public void deleteItem(Integer id) {
        if (!sportItemRepository.existsById(id)) {
            throw new RuntimeException("项目不存在");
        }

        List<Enrollment> enrollments = enrollmentRepository.findBySportItemId(id);
        if (!enrollments.isEmpty()) {
            List<Integer> enrollmentIds = enrollments.stream()
                    .map(Enrollment::getId)
                    .collect(Collectors.toList());

            List<Score> scores = scoreRepository.findByEnrollmentIdIn(enrollmentIds);
            if (!scores.isEmpty()) {
                scoreRepository.deleteAll(scores);
            }

            enrollmentRepository.deleteAll(enrollments);
        }

        List<Team> teams = teamRepository.findBySportItemId(id);
        if (!teams.isEmpty()) {
            teamRepository.deleteAll(teams);
        }

        sportItemRepository.deleteById(id);
    }
}

package com.example.sports.service.impl;

import com.example.sports.entity.SportsMeet;
import com.example.sports.repository.SportItemRepository;
import com.example.sports.repository.SportsMeetRepository;
import com.example.sports.service.SportsMeetService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * 运动会服务实现类
 */
@Service
public class SportsMeetServiceImpl implements SportsMeetService {

    @Autowired
    private SportsMeetRepository sportsMeetRepository;

    @Autowired
    private SportItemRepository sportItemRepository;

    @Override
    public List<SportsMeet> getAllMeets() {
        return sportsMeetRepository.findAll();
    }

    @Override
    public SportsMeet getMeetById(Integer id) {
        return sportsMeetRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("运动会不存在"));
    }

    @Override
    @Transactional
    public SportsMeet createMeet(SportsMeet meet) {
        return sportsMeetRepository.save(meet);
    }

    @Override
    @Transactional
    public SportsMeet updateMeet(Integer id, SportsMeet meet) {
        SportsMeet existing = sportsMeetRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("运动会不存在"));

        existing.setMeetName(meet.getMeetName());
        existing.setMeetNumber(meet.getMeetNumber());
        existing.setStartDate(meet.getStartDate());
        existing.setEndDate(meet.getEndDate());
        existing.setLocation(meet.getLocation());
        existing.setDescription(meet.getDescription());
        existing.setStatus(meet.getStatus());

        return sportsMeetRepository.save(existing);
    }

    @Override
    @Transactional
    public void deleteMeet(Integer id) {
        if (!sportsMeetRepository.existsById(id)) {
            throw new RuntimeException("运动会不存在");
        }
        if (!sportItemRepository.findBySportsMeetId(id).isEmpty()) {
            throw new RuntimeException("该运动会下存在运动项目，无法删除");
        }
        sportsMeetRepository.deleteById(id);
    }

    @Override
    @Transactional
    public SportsMeet setCurrentMeet(Integer id) {
        // 将所有运动会设置为非当前届
        List<SportsMeet> allMeets = sportsMeetRepository.findAll();
        for (SportsMeet meet : allMeets) {
            meet.setIsCurrent(0);
        }
        sportsMeetRepository.saveAll(allMeets);

        // 设置指定运动会为当前届
        SportsMeet meet = sportsMeetRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("运动会不存在"));
        meet.setIsCurrent(1);
        
        return sportsMeetRepository.save(meet);
    }

    @Override
    public SportsMeet getCurrentMeet() {
        return sportsMeetRepository.findByIsCurrent(1)
                .orElse(null);
    }
}

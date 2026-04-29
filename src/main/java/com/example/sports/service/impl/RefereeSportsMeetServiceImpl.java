package com.example.sports.service.impl;

import com.example.sports.entity.RefereeSportsMeet;
import com.example.sports.entity.SportsMeet;
import com.example.sports.entity.User;
import com.example.sports.repository.RefereeSportsMeetRepository;
import com.example.sports.repository.SportsMeetRepository;
import com.example.sports.repository.UserRepository;
import com.example.sports.service.RefereeSportsMeetService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * 裁判运动会关联服务实现
 */
@Service
public class RefereeSportsMeetServiceImpl implements RefereeSportsMeetService {

    @Autowired
    private RefereeSportsMeetRepository refereeSportsMeetRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SportsMeetRepository sportsMeetRepository;

    @Override
    @Transactional
    public RefereeSportsMeet assignSportsMeetToReferee(Integer userId, Integer sportsMeetId) {
        // 检查用户是否存在
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("用户不存在"));

        // 检查用户是否为裁判
        if (!"ROLE_REFEREE".equals(user.getRole().getRoleCode())) {
            throw new RuntimeException("只有裁判才能分配运动会权限");
        }

        // 检查运动会是否存在
        SportsMeet sportsMeet = sportsMeetRepository.findById(sportsMeetId)
                .orElseThrow(() -> new RuntimeException("运动会不存在"));

        // 检查是否已经分配
        if (refereeSportsMeetRepository.existsByUserIdAndSportsMeetIdAndStatus(user.getId(), sportsMeetId)) {
            throw new RuntimeException("该裁判已经拥有此运动会的权限");
        }

        // 创建关联关系
        RefereeSportsMeet refereeSportsMeet = new RefereeSportsMeet();
        refereeSportsMeet.setUser(user);
        refereeSportsMeet.setSportsMeet(sportsMeet);
        refereeSportsMeet.setStatus(1);

        return refereeSportsMeetRepository.save(refereeSportsMeet);
    }

    @Override
    @Transactional
    public void removeSportsMeetFromReferee(Integer userId, Integer sportsMeetId) {
        refereeSportsMeetRepository.deleteByUserIdAndSportsMeetId(userId, sportsMeetId);
    }

    @Override
    public List<RefereeSportsMeet> getRefereeSportsMeets(Integer userId) {
        return refereeSportsMeetRepository.findByUserIdAndStatus(userId, 1);
    }

    @Override
    public boolean hasPermission(User user, Integer sportsMeetId) {
        String roleCode = userRepository.findRoleCodeByUserId(user.getId());

        if ("ROLE_ADMIN".equals(roleCode)) {
            return true;
        }

        if ("ROLE_REFEREE".equals(roleCode)) {
            return refereeSportsMeetRepository.existsByUserIdAndSportsMeetIdAndStatus(user.getId(), sportsMeetId);
        }

        return false;
    }
}

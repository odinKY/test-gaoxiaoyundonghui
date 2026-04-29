package com.example.sports.controller;

import com.example.sports.dto.Result;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * 测试控制器
 */
@RestController
@RequestMapping("/api/test")
public class TestController {

    /**
     * 健康检查接口
     */
    @GetMapping("/health")
    public Result<String> health() {
        return Result.success("系统运行正常！");
    }

    /**
     * 欢迎信息
     */
    @GetMapping("/welcome")
    public Result<String> welcome() {
        return Result.success("欢迎使用高校运动会管理系统！", null);
    }
}

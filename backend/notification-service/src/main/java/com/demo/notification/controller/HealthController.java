package com.demo.notification.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class HealthController {

    @GetMapping("/api/notification/health")
    public Map<String, String> healthCheck() {
        return Map.of(
                "service", "Notification Service",
                "status", "UP",
                "technology", "Spring Boot 4 + Java 21"
        );
    }
}
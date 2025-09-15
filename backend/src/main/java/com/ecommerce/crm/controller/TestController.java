package com.ecommerce.crm.controller;

import com.ecommerce.crm.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/test")
@RequiredArgsConstructor
public class TestController {

    private final UserRepository userRepository;

    @GetMapping("/users")
    public String getUsers() {
        return "User count: " + userRepository.count() + 
               ", Users: " + userRepository.findAll().toString();
    }

    @GetMapping("/clear-users")
    public String clearUsers() {
        userRepository.deleteAll();
        return "All users deleted. Count: " + userRepository.count();
    }
}
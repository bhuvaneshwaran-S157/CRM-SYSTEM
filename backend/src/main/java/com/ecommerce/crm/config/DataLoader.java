package com.ecommerce.crm.config;

import com.ecommerce.crm.domain.User;
import com.ecommerce.crm.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataLoader implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        System.out.println("DataLoader running... User count: " + userRepository.count());
        if (userRepository.count() == 0) {
            System.out.println("Creating test users...");
            createUser("Admin User", "admin@crm.com", "admin123", User.Role.ADMIN);
            createUser("Sales Representative", "sales@crm.com", "sales123", User.Role.SALES_REP);
            createUser("Data Analyst", "analyst@crm.com", "analyst123", User.Role.ANALYST);
            System.out.println("Test users created successfully!");
        } else {
            System.out.println("Users already exist, skipping creation.");
        }
    }

    private void createUser(String name, String email, String password, User.Role role) {
        System.out.println("Creating user: " + email + " with role: " + role);
        User user = new User();
        user.setName(name);
        user.setEmail(email);
        String encodedPassword = passwordEncoder.encode(password);
        System.out.println("Encoded password length: " + encodedPassword.length());
        user.setPassword(encodedPassword);
        user.setRole(role);
        User savedUser = userRepository.save(user);
        System.out.println("User saved with ID: " + savedUser.getId());
    }
}
package com.ecommerce.crm.util;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordHashGenerator {
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(12);
        
        System.out.println("admin123: " + encoder.encode("admin123"));
        System.out.println("sales123: " + encoder.encode("sales123"));
        System.out.println("analyst123: " + encoder.encode("analyst123"));
    }
}
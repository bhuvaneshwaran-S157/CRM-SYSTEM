package com.ecommerce.crm.controller;

import com.ecommerce.crm.dto.UserDto;
import com.ecommerce.crm.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@Tag(name = "Authentication", description = "Authentication management APIs")
public class AuthController {

    @GetMapping("/me")
    @Operation(summary = "Get current user", description = "Get current authenticated user details")
    public ResponseEntity<UserDto> getCurrentUser(Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        
        UserDto userDto = new UserDto();
        userDto.setId(userPrincipal.getId());
        userDto.setName(userPrincipal.getName());
        userDto.setEmail(userPrincipal.getEmail());
        userDto.setRole(userPrincipal.getRole());
        
        return ResponseEntity.ok(userDto);
    }
}
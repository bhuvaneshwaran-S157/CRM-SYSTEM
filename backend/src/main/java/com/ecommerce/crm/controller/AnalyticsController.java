package com.ecommerce.crm.controller;

import com.ecommerce.crm.dto.AnalyticsDto;
import com.ecommerce.crm.service.AnalyticsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@RestController
@RequestMapping("/analytics")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@Tag(name = "Analytics", description = "Analytics and reporting APIs")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/kpis")
    @PreAuthorize("hasRole('ADMIN') or hasRole('ANALYST')")
    @Operation(summary = "Get KPI analytics", description = "Get analytics data for dashboards (Admin/Analyst only)")
    public ResponseEntity<AnalyticsDto> getKpis(
            @RequestParam String type,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        
        AnalyticsDto analytics = switch (type) {
            case "customer_growth" -> analyticsService.getCustomerGrowthAnalytics(startDate, endDate);
            case "interaction_volume" -> analyticsService.getInteractionVolumeAnalytics(startDate, endDate);
            case "average_order_value" -> analyticsService.getAverageOrderValueAnalytics(startDate, endDate);
            default -> throw new IllegalArgumentException("Invalid analytics type: " + type);
        };
        
        return ResponseEntity.ok(analytics);
    }
}
package com.ecommerce.crm.service;

import com.ecommerce.crm.dto.AnalyticsDto;
import com.ecommerce.crm.repository.CustomerRepository;
import com.ecommerce.crm.repository.InteractionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AnalyticsService {

    private final CustomerRepository customerRepository;
    private final InteractionRepository interactionRepository;

    public AnalyticsDto getCustomerGrowthAnalytics(LocalDate startDate, LocalDate endDate) {
        List<AnalyticsDto.DataPoint> dataPoints = new ArrayList<>();
        
        LocalDate current = startDate;
        while (!current.isAfter(endDate)) {
            LocalDateTime startOfDay = current.atStartOfDay();
            LocalDateTime endOfDay = current.atTime(LocalTime.MAX);
            
            Long count = customerRepository.countCustomersCreatedBetween(startOfDay, endOfDay);
            dataPoints.add(new AnalyticsDto.DataPoint(
                current.toString(), 
                BigDecimal.valueOf(count), 
                current
            ));
            current = current.plusDays(1);
        }
        
        return new AnalyticsDto("customer_growth", startDate, endDate, dataPoints);
    }

    public AnalyticsDto getInteractionVolumeAnalytics(LocalDate startDate, LocalDate endDate) {
        List<AnalyticsDto.DataPoint> dataPoints = new ArrayList<>();
        
        LocalDateTime startDateTime = startDate.atStartOfDay();
        LocalDateTime endDateTime = endDate.atTime(LocalTime.MAX);
        
        List<Object[]> results = interactionRepository.countInteractionsByUserBetween(startDateTime, endDateTime);
        
        for (Object[] result : results) {
            String userName = (String) result[0];
            Long count = (Long) result[1];
            dataPoints.add(new AnalyticsDto.DataPoint(
                userName, 
                BigDecimal.valueOf(count), 
                startDate
            ));
        }
        
        return new AnalyticsDto("interaction_volume", startDate, endDate, dataPoints);
    }

    public AnalyticsDto getAverageOrderValueAnalytics(LocalDate startDate, LocalDate endDate) {
        // Mock data for average order value - replace with actual order service integration
        List<AnalyticsDto.DataPoint> dataPoints = List.of(
            new AnalyticsDto.DataPoint("Electronics", new BigDecimal("299.99"), startDate),
            new AnalyticsDto.DataPoint("Clothing", new BigDecimal("89.99"), startDate),
            new AnalyticsDto.DataPoint("Books", new BigDecimal("24.99"), startDate)
        );
        return new AnalyticsDto("average_order_value", startDate, endDate, dataPoints);
    }
}
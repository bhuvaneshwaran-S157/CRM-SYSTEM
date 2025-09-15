package com.ecommerce.crm.dto;

import lombok.Data;
import lombok.AllArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Data
@AllArgsConstructor
public class AnalyticsDto {
    private String type;
    private LocalDate startDate;
    private LocalDate endDate;
    private List<DataPoint> data;

    @Data
    @AllArgsConstructor
    public static class DataPoint {
        private String label;
        private BigDecimal value;
        private LocalDate date;
    }
}
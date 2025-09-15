package com.ecommerce.crm.service;

import com.ecommerce.crm.dto.OrderDto;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;

@Service
public class MockOrderService implements OrderService {

    @Override
    public List<OrderDto> getOrdersByCustomerId(Long customerId) {
        // Mock data - replace with actual external API call
        return Arrays.asList(
            new OrderDto(
                "ORD-" + customerId + "-001",
                LocalDateTime.now().minusDays(5),
                new BigDecimal("299.99"),
                "COMPLETED",
                Arrays.asList(
                    new OrderDto.OrderItemDto("Product A", 2, new BigDecimal("149.99")),
                    new OrderDto.OrderItemDto("Product B", 1, new BigDecimal("149.99"))
                )
            ),
            new OrderDto(
                "ORD-" + customerId + "-002",
                LocalDateTime.now().minusDays(15),
                new BigDecimal("89.99"),
                "SHIPPED",
                Arrays.asList(
                    new OrderDto.OrderItemDto("Product C", 1, new BigDecimal("89.99"))
                )
            )
        );
    }
}
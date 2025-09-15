package com.ecommerce.crm.service;

import com.ecommerce.crm.dto.OrderDto;

import java.util.List;

public interface OrderService {
    List<OrderDto> getOrdersByCustomerId(Long customerId);
}
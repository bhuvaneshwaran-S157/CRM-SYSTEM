package com.ecommerce.crm.controller;

import com.ecommerce.crm.dto.CustomerDto;
import com.ecommerce.crm.dto.InteractionDto;
import com.ecommerce.crm.dto.OrderDto;
import com.ecommerce.crm.security.UserPrincipal;
import com.ecommerce.crm.service.CustomerService;
import com.ecommerce.crm.service.InteractionService;
import com.ecommerce.crm.service.OrderService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/customers")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@Tag(name = "Customer Management", description = "Customer management APIs")
public class CustomerController {

    private final CustomerService customerService;
    private final InteractionService interactionService;
    private final OrderService orderService;

    @GetMapping
    @Operation(summary = "Get customers", description = "Get customers with search, filter, pagination, and sorting")
    public ResponseEntity<Page<CustomerDto>> getCustomers(
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "name") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir) {
        
        Sort sort = sortDir.equalsIgnoreCase("desc") ? 
            Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        
        Page<CustomerDto> customers = customerService.getCustomers(search, pageable);
        return ResponseEntity.ok(customers);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get customer by ID", description = "Retrieve customer details by ID")
    public ResponseEntity<CustomerDto> getCustomerById(@PathVariable Long id) {
        CustomerDto customer = customerService.getCustomerById(id);
        return ResponseEntity.ok(customer);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update customer", description = "Update customer information")
    public ResponseEntity<CustomerDto> updateCustomer(@PathVariable Long id, 
                                                     @Valid @RequestBody CustomerDto customerDto) {
        CustomerDto updatedCustomer = customerService.updateCustomer(id, customerDto);
        return ResponseEntity.ok(updatedCustomer);
    }

    @PostMapping
    @Operation(summary = "Create customer", description = "Create a new customer")
    public ResponseEntity<CustomerDto> createCustomer(@Valid @RequestBody CustomerDto customerDto) {
        CustomerDto createdCustomer = customerService.createCustomer(customerDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdCustomer);
    }

    @GetMapping("/{id}/interactions")
    @Operation(summary = "Get customer interactions", description = "Get interactions for a specific customer")
    public ResponseEntity<Page<InteractionDto>> getCustomerInteractions(
            @PathVariable Long id,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        
        Pageable pageable = PageRequest.of(page, size);
        Page<InteractionDto> interactions = interactionService.getInteractionsByCustomer(id, pageable);
        return ResponseEntity.ok(interactions);
    }

    @PostMapping("/{id}/interactions")
    @Operation(summary = "Create interaction", description = "Create a new interaction for a customer")
    public ResponseEntity<InteractionDto> createInteraction(@PathVariable Long id,
                                                           @Valid @RequestBody InteractionDto interactionDto,
                                                           @AuthenticationPrincipal UserPrincipal userPrincipal) {
        InteractionDto createdInteraction = interactionService.createInteraction(id, interactionDto, userPrincipal.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(createdInteraction);
    }

    @GetMapping("/{id}/orders")
    @Operation(summary = "Get customer orders", description = "Get order history for a specific customer")
    public ResponseEntity<List<OrderDto>> getCustomerOrders(@PathVariable Long id) {
        List<OrderDto> orders = orderService.getOrdersByCustomerId(id);
        return ResponseEntity.ok(orders);
    }
}
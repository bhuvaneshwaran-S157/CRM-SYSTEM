package com.ecommerce.crm.service;

import com.ecommerce.crm.domain.Customer;
import com.ecommerce.crm.domain.Interaction;
import com.ecommerce.crm.dto.CustomerDto;
import com.ecommerce.crm.exception.ResourceNotFoundException;
import com.ecommerce.crm.repository.CustomerRepository;
import com.ecommerce.crm.repository.InteractionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class CustomerService {

    private final CustomerRepository customerRepository;
    private final InteractionRepository interactionRepository;

    public Page<CustomerDto> getCustomers(String search, Pageable pageable) {
        Page<Customer> customers = customerRepository.findBySearchTerm(search, pageable);
        return customers.map(this::convertToDto);
    }

    public CustomerDto getCustomerById(Long id) {
        Customer customer = findCustomerById(id);
        return convertToDto(customer);
    }

    public CustomerDto updateCustomer(Long id, CustomerDto customerDto) {
        Customer customer = findCustomerById(id);
        mapDtoFieldsToEntity(customerDto, customer);
        Customer savedCustomer = customerRepository.save(customer);
        return convertToDto(savedCustomer);
    }

    public CustomerDto createCustomer(CustomerDto customerDto) {
        if (customerRepository.existsByEmail(customerDto.getEmail())) {
            throw new IllegalArgumentException("Email already exists");
        }

        Customer customer = convertToEntity(customerDto);
        Customer savedCustomer = customerRepository.save(customer);
        return convertToDto(savedCustomer);
    }

    private Customer findCustomerById(Long id) {
        return customerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found with id: " + id));
    }

    private void mapDtoFieldsToEntity(CustomerDto dto, Customer customer) {
        customer.setName(dto.getName());
        customer.setEmail(dto.getEmail());
        customer.setPhone(dto.getPhone());
        customer.setCompany(dto.getCompany());
        customer.setNotes(dto.getNotes());
    }

    private CustomerDto convertToDto(Customer customer) {
        CustomerDto dto = new CustomerDto();
        dto.setId(customer.getId());
        dto.setName(customer.getName());
        dto.setEmail(customer.getEmail());
        dto.setPhone(customer.getPhone());
        dto.setCompany(customer.getCompany());
        dto.setNotes(customer.getNotes());
        dto.setCreatedAt(customer.getCreatedAt());
        dto.setUpdatedAt(customer.getUpdatedAt());

        if (customer.getInteractions() != null && !customer.getInteractions().isEmpty()) {
            LocalDateTime lastInteraction = customer.getInteractions().stream()
                    .map(Interaction::getInteractionDate)
                    .max(LocalDateTime::compareTo)
                    .orElse(null);
            dto.setLastInteractionDate(lastInteraction);
        }

        return dto;
    }

    private Customer convertToEntity(CustomerDto dto) {
        Customer customer = new Customer();
        mapDtoFieldsToEntity(dto, customer);
        return customer;
    }
}
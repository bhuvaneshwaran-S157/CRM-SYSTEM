package com.ecommerce.crm.service;

import com.ecommerce.crm.domain.Customer;
import com.ecommerce.crm.domain.Interaction;
import com.ecommerce.crm.domain.User;
import com.ecommerce.crm.dto.InteractionDto;
import com.ecommerce.crm.exception.ResourceNotFoundException;
import com.ecommerce.crm.repository.CustomerRepository;
import com.ecommerce.crm.repository.InteractionRepository;
import com.ecommerce.crm.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class InteractionService {

    private final InteractionRepository interactionRepository;
    private final CustomerRepository customerRepository;
    private final UserRepository userRepository;

    public Page<InteractionDto> getInteractionsByCustomer(Long customerId, Pageable pageable) {
        Page<Interaction> interactions = interactionRepository.findByCustomerIdOrderByInteractionDateDesc(customerId, pageable);
        return interactions.map(this::convertToDto);
    }

    public InteractionDto createInteraction(Long customerId, InteractionDto interactionDto, Long userId) {
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found with id: " + customerId));
        
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

        Interaction interaction = convertToEntity(interactionDto);
        interaction.setCustomer(customer);
        interaction.setUser(user);

        Interaction savedInteraction = interactionRepository.save(interaction);
        return convertToDto(savedInteraction);
    }

    public List<InteractionDto> getRecentInteractions() {
        List<Interaction> interactions = interactionRepository.findTop10ByOrderByInteractionDateDesc();
        return interactions.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public List<InteractionDto> getRecentInteractionsByUser(Long userId) {
        List<Interaction> interactions = interactionRepository.findRecentByUserId(userId, PageRequest.of(0, 10));
        return interactions.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    private InteractionDto convertToDto(Interaction interaction) {
        InteractionDto dto = new InteractionDto();
        dto.setId(interaction.getId());
        dto.setType(interaction.getType());
        dto.setNotes(interaction.getNotes());
        dto.setInteractionDate(interaction.getInteractionDate());
        dto.setCustomerId(interaction.getCustomer().getId());
        dto.setUserId(interaction.getUser().getId());
        dto.setUserName(interaction.getUser().getName());
        return dto;
    }

    private Interaction convertToEntity(InteractionDto dto) {
        Interaction interaction = new Interaction();
        interaction.setType(dto.getType());
        interaction.setNotes(dto.getNotes());
        interaction.setInteractionDate(dto.getInteractionDate());
        return interaction;
    }
}
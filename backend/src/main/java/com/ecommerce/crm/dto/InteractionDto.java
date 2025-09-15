package com.ecommerce.crm.dto;

import com.ecommerce.crm.domain.Interaction;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class InteractionDto {
    private Long id;

    @NotNull
    private Interaction.InteractionType type;

    @NotBlank
    private String notes;

    private LocalDateTime interactionDate;
    private Long customerId;
    private Long userId;
    private String userName;
}
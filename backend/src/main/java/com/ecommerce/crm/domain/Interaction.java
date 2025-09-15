package com.ecommerce.crm.domain;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "interactions")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Interaction {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private InteractionType type;

    @NotBlank
    @Column(columnDefinition = "TEXT", nullable = false)
    private String notes;

    @Column(name = "interaction_date", nullable = false)
    private LocalDateTime interactionDate;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    @NotNull
    private Customer customer;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @NotNull
    private User user;

    @PrePersist
    protected void onCreate() {
        if (interactionDate == null) {
            interactionDate = LocalDateTime.now();
        }
    }

    public enum InteractionType {
        CALL, EMAIL, MEETING, TICKET
    }
}
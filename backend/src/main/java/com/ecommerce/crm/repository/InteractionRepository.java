package com.ecommerce.crm.repository;

import com.ecommerce.crm.domain.Interaction;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface InteractionRepository extends JpaRepository<Interaction, Long> {
    
    Page<Interaction> findByCustomerIdOrderByInteractionDateDesc(Long customerId, Pageable pageable);
    
    List<Interaction> findTop10ByOrderByInteractionDateDesc();
    
    @Query("SELECT i FROM Interaction i WHERE i.user.id = :userId ORDER BY i.interactionDate DESC")
    List<Interaction> findRecentByUserId(@Param("userId") Long userId, Pageable pageable);
    
    @Query("SELECT COUNT(i) FROM Interaction i WHERE i.interactionDate >= :startDate AND i.interactionDate <= :endDate")
    Long countInteractionsBetween(@Param("startDate") LocalDateTime startDate, 
                                 @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT i.user.name, COUNT(i) FROM Interaction i WHERE i.interactionDate >= :startDate AND i.interactionDate <= :endDate GROUP BY i.user.id, i.user.name")
    List<Object[]> countInteractionsByUserBetween(@Param("startDate") LocalDateTime startDate, 
                                                 @Param("endDate") LocalDateTime endDate);
}
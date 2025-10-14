package com.example.RoomSliceBackend.repository

import com.example.RoomSliceBackend.entity.PaymentTaskEntity
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.data.repository.query.Param
import java.util.UUID
import org.springframework.stereotype.Repository

@Repository
interface PaymentTaskRepository: JpaRepository<PaymentTaskEntity, UUID> {
    
    @Query("SELECT pt FROM PaymentTaskEntity pt WHERE pt.householdId = :householdId")
    fun findByHouseholdId(@Param("householdId") householdId: UUID): List<PaymentTaskEntity>
}

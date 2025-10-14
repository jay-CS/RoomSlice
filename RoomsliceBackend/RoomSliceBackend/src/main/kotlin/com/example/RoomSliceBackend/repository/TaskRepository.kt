package com.example.RoomSliceBackend.repository

import com.example.RoomSliceBackend.entity.TaskEntity
import org.springframework.data.jpa.repository.JpaRepository
import java.util.UUID
import java.util.Optional
import org.springframework.stereotype.Repository

@Repository
interface TaskRepository: JpaRepository<TaskEntity, UUID> {
    fun findByHouseholdId(householdId: UUID): List<TaskEntity>

    fun findByCreatedBy(userId: UUID): List<TaskEntity>
}


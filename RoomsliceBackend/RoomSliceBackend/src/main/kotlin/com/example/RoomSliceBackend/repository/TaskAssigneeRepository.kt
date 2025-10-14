package com.example.RoomSliceBackend.repository

import com.example.RoomSliceBackend.entity.TaskAssigneeEntity
import com.example.RoomSliceBackend.entity.TaskAssigneeId
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.data.repository.query.Param
import org.springframework.stereotype.Repository
import java.util.UUID

@Repository
interface TaskAssigneeRepository: JpaRepository<TaskAssigneeEntity, TaskAssigneeId> {
    
    // Find all assignees for a specific task
    fun findByTaskId(taskId: UUID): List<TaskAssigneeEntity>
    
    // Find all tasks assigned to a specific assignee
    fun findById_Assignee(assignee: UUID): List<TaskAssigneeEntity>
    
    // Find assignee record for a specific task and assignee
    fun findById_TaskIdAndId_Assignee(taskId: UUID, assignee: UUID): TaskAssigneeEntity?
    
    // Delete all assignees for a specific task
    fun deleteByTaskId(taskId: UUID): Unit
    
    // Delete specific assignee for a task and assignee
    fun deleteById_TaskIdAndId_Assignee(taskId: UUID, assignee: UUID): Unit
    
    // Find tasks assigned to an assignee in a specific household
    @Query("SELECT ta FROM TaskAssigneeEntity ta " +
           "JOIN ta.task t " +
           "WHERE ta.id.assignee = :assignee AND t.householdId = :householdId")
    fun findByAssigneeAndHouseholdId(@Param("assignee") assignee: UUID, @Param("householdId") householdId: UUID): List<TaskAssigneeEntity>
    
    // Count how many assignees are assigned to a task
    fun countByTaskId(taskId: UUID): Long
    
    // Check if an assignee is assigned to a task
    fun existsById_TaskIdAndId_Assignee(taskId: UUID, assignee: UUID): Boolean
}
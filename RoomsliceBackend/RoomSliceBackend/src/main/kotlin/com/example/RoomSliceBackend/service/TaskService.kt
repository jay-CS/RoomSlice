package com.example.RoomSliceBackend.service

import com.example.RoomSliceBackend.controller.CreateTaskRequest
import com.example.RoomSliceBackend.controller.UpdateTaskRequest
import com.example.RoomSliceBackend.entity.TaskEntity
import com.example.RoomSliceBackend.entity.TaskAssigneeEntity
import com.example.RoomSliceBackend.entity.TaskAssigneeId
import com.example.RoomSliceBackend.entity.TaskStatus
import com.example.RoomSliceBackend.repository.TaskRepository
import com.example.RoomSliceBackend.repository.TaskAssigneeRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.OffsetDateTime
import java.util.UUID
import java.util.Optional

@Service
class TaskService(
    private val taskRepository: TaskRepository,
    private val taskAssigneeRepository: TaskAssigneeRepository
) {

    fun findById(id: UUID): Optional<TaskEntity> {
        return taskRepository.findById(id)
    }

    fun findByHouseholdId(householdId: UUID): List<TaskEntity> {
        return taskRepository.findByHouseholdId(householdId)
    }

    fun findByUserId(userID: UUID): List<TaskEntity> {
        return taskRepository.findByCreatedBy(userID)
    }

    // Find tasks assigned to a specific assignee
    fun findAssignedToAssignee(assignee: UUID): List<TaskEntity> {
        val assigneeEntities = taskAssigneeRepository.findById_Assignee(assignee)
        return assigneeEntities.map { assigneeEntity ->
            assigneeEntity.task // Use the task relationship
        }
    }

    // Find tasks assigned to an assignee in a specific household
    fun findAssignedToAssigneeInHousehold(assignee: UUID, householdId: UUID): List<TaskEntity> {
        val assigneeEntities = taskAssigneeRepository.findByAssigneeAndHouseholdId(assignee, householdId)
        return assigneeEntities.map { assigneeEntity ->
            assigneeEntity.task // Use the task relationship
        }
    }

    @Transactional
    fun createTask(task: CreateTaskRequest): TaskEntity {
        val newTask = TaskEntity(
            id = UUID.randomUUID(),
            title = task.title,
            description = task.description,
            dueAt = task.dueAt,
            status = task.status,
            priority = task.priority,
            category = task.category,
            householdId = task.householdId,
            createdBy = task.createdBy,
            updatedAt = OffsetDateTime.now(),
            completed = false,
        )
        
        val savedTask = taskRepository.save<TaskEntity>(newTask)
        
        // Handle assignees if provided
        val assigneeEntities = mutableListOf<TaskAssigneeEntity>()
        if (task.assignedTo.isNotEmpty()) {
            // Remove duplicates from assignedTo list
            val uniqueAssigneeIds = task.assignedTo.distinct()
            
            uniqueAssigneeIds.forEach { assigneeId ->
                // Check if assignee already exists to prevent duplicate key errors
                val existingAssignee = taskAssigneeRepository.findById_TaskIdAndId_Assignee(savedTask.id, assigneeId)
                if (existingAssignee == null) {
                    val assignee = TaskAssigneeEntity(
                        id = TaskAssigneeId(
                            taskId = savedTask.id,
                            assignee = assigneeId
                        ),
                        task = savedTask,
                        assignedAt = OffsetDateTime.now(),
                        completed = false,
                        completedAt = null,
                        lastNotifiedAt = null
                    )
                    val savedAssignee = taskAssigneeRepository.save(assignee)
                    assigneeEntities.add(savedAssignee)
                } else {
                    assigneeEntities.add(existingAssignee)
                }
            }
        }
        
        // Manually add assignees to the task's assignees list
        savedTask.assignees.addAll(assigneeEntities)
        
        return savedTask
    }

    @Transactional
    fun updateTask(id: UUID, task: UpdateTaskRequest): TaskEntity {
        val existingTask = taskRepository.findById(id)

        if (existingTask.isEmpty) {
            throw RuntimeException("Task not found")
        }

        val taskEntity = existingTask.get()
        
        // Update task fields
        taskEntity.title = task.title
        taskEntity.description = task.description
        taskEntity.status = task.status
        taskEntity.priority = task.priority
        taskEntity.dueAt = task.dueAt
        taskEntity.category = task.category
        taskEntity.updatedAt = OffsetDateTime.now()
        
        val savedEntity = taskRepository.save<TaskEntity>(taskEntity)
        val assigneeEntities = mutableListOf<TaskAssigneeEntity>()
        
        // Handle assignee updates if provided
        if (task.assignedTo != null) {
            // Remove existing assignees
            taskAssigneeRepository.deleteByTaskId(id)
            
            // Remove duplicates from assignedTo list
            val uniqueAssigneeIds = task.assignedTo.distinct()
            
            // Add new assignees
            uniqueAssigneeIds.forEach { assigneeId ->
                val assignee = TaskAssigneeEntity(
                    id = TaskAssigneeId(
                        taskId = id,
                        assignee = assigneeId  // Use assignee field name
                    ),
                    task = savedEntity, // Set the task relationship
                    assignedAt = OffsetDateTime.now(),
                    completed = false,
                    completedAt = null,
                    lastNotifiedAt = null
                )
                val savedAssignee = taskAssigneeRepository.save(assignee)
                assigneeEntities.add(savedAssignee)
            }
        }

        // Save the task again to ensure assignees are properly persisted
        val finalTask = taskRepository.save(savedEntity)
        
        // Manually add assignees to ensure they're included in the response
        finalTask.assignees.addAll(assigneeEntities)
        
        return finalTask
    }

    @Transactional
    fun deleteTask(id: UUID): Unit {
        // Delete all assignees first
        taskAssigneeRepository.deleteByTaskId(id)
        // Then delete the task
        return taskRepository.deleteById(id)
    }

    // Add assignee to existing task
    @Transactional
    fun addAssignee(taskId: UUID, assigneeId: UUID, assignedBy: UUID): TaskAssigneeEntity {
        val task = taskRepository.findById(taskId).orElseThrow { RuntimeException("Task not found") }
        
        val assignee = TaskAssigneeEntity(
            id = TaskAssigneeId(
                taskId = taskId,
                assignee = assigneeId  // Use assignee field name
            ),
            task = task, // Set the task relationship
            assignedAt = OffsetDateTime.now(),
            completed = false,
            completedAt = null,
            lastNotifiedAt = null
        )
        return taskAssigneeRepository.save(assignee)
    }

    // Remove assignee from task
    @Transactional
    fun removeAssignee(taskId: UUID, assigneeId: UUID): Unit {
        taskAssigneeRepository.deleteById_TaskIdAndId_Assignee(taskId, assigneeId)
    }

    // Get task with all assignees
    fun getTaskWithAssignees(taskId: UUID): Optional<TaskEntity> {
        return taskRepository.findById(taskId)
    }

    // Get all assignees for a task
    fun getTaskAssignees(taskId: UUID): List<TaskAssigneeEntity> {
        return taskAssigneeRepository.findByTaskId(taskId)
    }

    // Complete a task
    @Transactional
    fun completeTask(taskId: UUID): TaskEntity {
        val taskOptional = taskRepository.findById(taskId)
        if (taskOptional.isEmpty) {
            throw RuntimeException("Task not found with id: $taskId")
        }
        val task = taskOptional.get()
        task.status = TaskStatus.COMPLETED
        task.updatedAt = OffsetDateTime.now()
        return taskRepository.save(task)
    }
}
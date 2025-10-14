package com.example.RoomSliceBackend.controller
import com.example.RoomSliceBackend.entity.TaskPriority
import com.example.RoomSliceBackend.entity.TaskEntity
import com.example.RoomSliceBackend.entity.TaskStatus
import com.example.RoomSliceBackend.entity.TaskAssigneeEntity
import com.example.RoomSliceBackend.service.TaskService
import org.springframework.web.bind.annotation.*
import org.springframework.http.ResponseEntity
import org.springframework.http.HttpStatus
import org.springframework.web.server.ResponseStatusException
import java.util.UUID
import java.time.OffsetDateTime

data class CreateTaskRequest(
    val title: String,
    val description: String?,
    var dueAt: OffsetDateTime,
    val priority: TaskPriority,
    var status: TaskStatus,
    val category: String?,
    val householdId: UUID,
    val createdBy: UUID,
    val assignedTo: List<UUID>
)

data class UpdateTaskRequest(
    val title: String,
    val description: String?,
    var dueAt: OffsetDateTime,
    val priority: TaskPriority,
    var status: TaskStatus,
    val category: String?,
    val assignedTo: List<UUID>
)

// New DTO for task with assignee information
data class TaskWithAssigneeResponse(
    val id: UUID,
    val title: String,
    val description: String?,
    val status: TaskStatus,
    val priority: TaskPriority,
    val dueAt: OffsetDateTime,
    val category: String?,
    val householdId: UUID,
    val createdBy: UUID,
    val updatedAt: OffsetDateTime,
    val assignees: List<AssigneeInfo>
)

data class AssigneeInfo(
    val assignee: UUID, // The assignee user ID
    val assignedAt: OffsetDateTime,
    val completed: Boolean,
    val completedAt: OffsetDateTime?,
    val lastNotifiedAt: OffsetDateTime?
)

@RestController
@RequestMapping("/api/tasks")
class TaskController(private val taskService: TaskService) {

    @GetMapping("/household/{householdId}")
    fun getTasksByHousehold(@PathVariable householdId: UUID): ResponseEntity<List<TaskWithAssigneeResponse>> {
        return try {
            val tasks = taskService.findByHouseholdId(householdId)
            val tasksWithAssignees = tasks.map { task ->
                val assignees = taskService.getTaskAssignees(task.id)
                TaskWithAssigneeResponse(
                    id = task.id,
                    title = task.title,
                    description = task.description,
                    status = task.status,
                    priority = task.priority,
                    dueAt = task.dueAt,
                    category = task.category,
                    householdId = task.householdId,
                    createdBy = task.createdBy,
                    updatedAt = task.updatedAt,
                    assignees = assignees.map { assignee ->
                        AssigneeInfo(
                            assignee = assignee.id.assignee,
                            assignedAt = assignee.assignedAt,
                            completed = assignee.completed,
                            completedAt = assignee.completedAt,
                            lastNotifiedAt = assignee.lastNotifiedAt
                        )
                    }
                )
            }
            ResponseEntity.ok(tasksWithAssignees)
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to retrieve household tasks", e)
        }
    }

    @PostMapping("/create")
    fun createTask(@RequestBody task: CreateTaskRequest): ResponseEntity<TaskWithAssigneeResponse> {
        return try {
            val createdTask = taskService.createTask(task)
            val assignees = taskService.getTaskAssignees(createdTask.id)
            
            val response = TaskWithAssigneeResponse(
                id = createdTask.id,
                title = createdTask.title,
                description = createdTask.description,
                status = createdTask.status,
                priority = createdTask.priority,
                dueAt = createdTask.dueAt,
                category = createdTask.category,
                householdId = createdTask.householdId,
                createdBy = createdTask.createdBy,
                updatedAt = createdTask.updatedAt,
                assignees = assignees.map { assignee ->
                    AssigneeInfo(
                        assignee = assignee.id.assignee,
                        assignedAt = assignee.assignedAt,
                        completed = assignee.completed,
                        completedAt = assignee.completedAt,
                        lastNotifiedAt = assignee.lastNotifiedAt
                    )
                }
            )
            
            ResponseEntity.ok(response)
        } catch (e: IllegalArgumentException) {
            throw ResponseStatusException(HttpStatus.BAD_REQUEST, e.message, e)
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to create task", e)
        }
    }

    @PutMapping("/{id}")
    fun updateTask(@PathVariable id: UUID, @RequestBody task: UpdateTaskRequest): ResponseEntity<TaskWithAssigneeResponse> {
        return try {
            val updatedTask = taskService.updateTask(id, task)
            val assignees = taskService.getTaskAssignees(updatedTask.id)
            
            val response = TaskWithAssigneeResponse(
                id = updatedTask.id,
                title = updatedTask.title,
                description = updatedTask.description,
                status = updatedTask.status,
                priority = updatedTask.priority,
                dueAt = updatedTask.dueAt,
                category = updatedTask.category,
                householdId = updatedTask.householdId,
                createdBy = updatedTask.createdBy,
                updatedAt = updatedTask.updatedAt,
                assignees = assignees.map { assignee ->
                    AssigneeInfo(
                        assignee = assignee.id.assignee,
                        assignedAt = assignee.assignedAt,
                        completed = assignee.completed,
                        completedAt = assignee.completedAt,
                        lastNotifiedAt = assignee.lastNotifiedAt
                    )
                }
            )
            
            ResponseEntity.ok(response)
        } catch (e: NoSuchElementException) {
            throw ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found", e)
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to update task", e)
        }
    }

    @PutMapping("/{id}/complete")
    fun completeTask(@PathVariable id: UUID): ResponseEntity<TaskWithAssigneeResponse> {
        return try {
            val completedTask = taskService.completeTask(id)
            val assignees = taskService.getTaskAssignees(completedTask.id)
            
            val response = TaskWithAssigneeResponse(
                id = completedTask.id,
                title = completedTask.title,
                description = completedTask.description,
                status = completedTask.status,
                priority = completedTask.priority,
                dueAt = completedTask.dueAt,
                category = completedTask.category,
                householdId = completedTask.householdId,
                createdBy = completedTask.createdBy,
                updatedAt = completedTask.updatedAt,
                assignees = assignees.map { assignee ->
                    AssigneeInfo(
                        assignee = assignee.id.assignee,
                        assignedAt = assignee.assignedAt,
                        completed = assignee.completed,
                        completedAt = assignee.completedAt,
                        lastNotifiedAt = assignee.lastNotifiedAt
                    )
                }
            )
            
            ResponseEntity.ok(response)
        } catch (e: NoSuchElementException) {
            throw ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found", e)
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to complete task", e)
        }
    }

    @DeleteMapping("/{id}")
    fun deleteTask(@PathVariable id: UUID): ResponseEntity<Unit> {
        return try {
            taskService.deleteTask(id)
            ResponseEntity.noContent().build()
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to delete task", e)
        }
    }
}
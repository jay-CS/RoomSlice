package com.example.RoomSliceBackend.controller;
import com.example.RoomSliceBackend.entity.TaskEntity
import com.example.RoomSliceBackend.service.TaskService
import com.example.RoomSliceBackend.service.UserService
import org.springframework.web.bind.annotation.*
import org.springframework.http.ResponseEntity
import org.springframework.http.HttpStatus
import org.springframework.web.server.ResponseStatusException
import java.util.UUID

@RestController
@RequestMapping("/api/users")
class UserController(private val userService: UserService, private val taskService: TaskService) {

    @GetMapping("/{id}/tasks")
    fun getUserTasks(@PathVariable id: UUID): ResponseEntity<List<TaskEntity>> {
        return try {
            ResponseEntity.ok(taskService.findByUserId(id))
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to retrieve user tasks", e)
        }
    }
}

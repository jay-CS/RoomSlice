package com.example.RoomSliceBackend.entity

import com.fasterxml.jackson.annotation.JsonBackReference
import jakarta.persistence.*
import java.io.Serializable
import java.time.OffsetDateTime
import java.util.UUID

@Embeddable
data class TaskAssigneeId(
    @Column(name = "task_id") val taskId: UUID = UUID(0,0),
    @Column(name = "assignee_id") val assignee: UUID = UUID(0,0)  // Changed from userId to assignee
) : Serializable

@Entity
@Table(name = "task_assignees")
data class TaskAssigneeEntity(

    @EmbeddedId
    val id: TaskAssigneeId,

    @MapsId("taskId")
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "task_id", nullable = false)
    @JsonBackReference  // Use JsonBackReference to break circular reference
    val task: TaskEntity,

    @Column(name = "assigned_at", nullable = false)
    val assignedAt: OffsetDateTime = OffsetDateTime.now(),

    @Column(name = "completed", nullable = false)
    val completed: Boolean = false,

    @Column(name = "completed_at")
    val completedAt: OffsetDateTime? = null,

    @Column(name = "last_notified_at")
    val lastNotifiedAt: OffsetDateTime? = null,
)
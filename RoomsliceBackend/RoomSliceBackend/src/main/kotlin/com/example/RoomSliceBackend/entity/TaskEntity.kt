package com.example.RoomSliceBackend.entity

import com.fasterxml.jackson.databind.JsonNode
import com.fasterxml.jackson.annotation.JsonManagedReference
import jakarta.persistence.*
import org.hibernate.annotations.DynamicUpdate
import org.hibernate.annotations.JdbcType
import org.hibernate.type.SqlTypes
import org.hibernate.annotations.JdbcTypeCode
import org.hibernate.dialect.PostgreSQLEnumJdbcType
import java.time.Instant
import java.time.OffsetDateTime
import java.util.UUID

enum class TaskStatus { OPEN, SNOOZED, CANCELED, COMPLETED }
enum class TaskPriority  {  LOW, MEDIUM, HIGH }

@Entity
@DynamicUpdate
@Table(name = "tasks")
data class TaskEntity(

    @Id
    @Column(name = "id", nullable = false, updatable = false)
    val id: UUID = UUID.randomUUID(),

    // If you prefer no proxies in API, keep scalar FK. If you want relations, see comment below.
    @Column(name = "household_id", nullable = false)
    val householdId: UUID,

    @Column(name = "title", nullable = false)
    var title: String,

    @Column(name = "description")
    var description: String? = null,

    // Map to Postgres enum "task_status"
    @Enumerated(EnumType.STRING)
    @JdbcType(PostgreSQLEnumJdbcType::class)
    @Column(name = "status", nullable = false, columnDefinition = "task_status")
    var status: TaskStatus = TaskStatus.OPEN,

    // Map to Postgres enum "priority"
    @Enumerated(EnumType.STRING)
    @JdbcType(PostgreSQLEnumJdbcType::class)
    @Column(name = "priority", columnDefinition = "task_priority")
    var priority: TaskPriority= TaskPriority.LOW,

    @Column(name = "due_at", nullable = false)
    var dueAt: OffsetDateTime = OffsetDateTime.now(),

    @Column(name = "created_by", nullable = false)
    var createdBy: UUID,

    @Column(name = "updated_at", nullable = false)
    var updatedAt: OffsetDateTime,

    @Column(name = "completed", nullable = false)
    var completed: Boolean,

    // JSONB fields
//    @JdbcTypeCode(SqlTypes.JSON)
//    @Column(name = "recurrence", columnDefinition = "jsonb")
//    var recurrence: JsonNode? = null,
//
//    @JdbcTypeCode(SqlTypes.JSON)
//    @Column(name = "reminder_rules", columnDefinition = "jsonb")
//    var reminderRules: JsonNode? = null,

    @Column(name = "category")
    var category: String? = null,

    // One-to-many relationship with task assignees - Use JsonManagedReference to break circular reference
    @OneToMany(mappedBy = "task", cascade = [CascadeType.ALL], fetch = FetchType.LAZY)
    @JsonManagedReference
    val assignees: MutableList<TaskAssigneeEntity> = mutableListOf()
)
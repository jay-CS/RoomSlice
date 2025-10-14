package com.example.RoomSliceBackend.entity

import jakarta.persistence.*
import org.hibernate.annotations.JdbcType
import org.hibernate.dialect.PostgreSQLEnumJdbcType
import java.time.OffsetDateTime
import java.util.UUID

enum class PaymentStatus { UNPAID, PAID, CANCELED }

@Entity
@Table(name = "payment_tasks")
data class PaymentTaskEntity(
    @Id
    @Column(name = "id", nullable = false, updatable = false)
    val id: UUID = UUID.randomUUID(),

    @Column(name = "household_id", nullable = false)
    var householdId: UUID,

    @Column(name = "title", nullable = false)
    var title: String,

    @Column(name = "description")
    var description: String? = null,

    @Column(name = "total_amount_cents", nullable = false)
    var totalAmountCents: Long,

    @Column(name = "category", nullable = false)
    var category: String,

    @Column(name = "paid_by", nullable = false)
    var paidBy: UUID,

    @Column(name = "due_at", nullable = false)
    var dueAt: OffsetDateTime,

    @Enumerated(EnumType.STRING)
    @JdbcType(PostgreSQLEnumJdbcType::class)
    @Column(name = "status", nullable = false)
    var status: PaymentStatus = PaymentStatus.UNPAID,

    @Column(name = "version", nullable = false)
    var version: Int = 0,

    @Column(name = "created_at", nullable = false)
    val createdAt: OffsetDateTime = OffsetDateTime.now(),

    @Column(name = "updated_at", nullable = false)
    var updatedAt: OffsetDateTime = OffsetDateTime.now()
)

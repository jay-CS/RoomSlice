package com.example.RoomSliceBackend.entity

import jakarta.persistence.*
import java.time.OffsetDateTime
import java.util.UUID

@Entity
@Table(name = "payment_shares")
data class PaymentShareEntity(
    @Id
    @Column(name = "id", nullable = false, updatable = false)
    val id: UUID = UUID.randomUUID(),

    @Column(name = "payment_task_id", nullable = false)
    var paymentTaskId: UUID,

    @Column(name = "user_id", nullable = false)
    var userId: UUID,

    @Column(name = "amount_cents", nullable = false)
    var amountCents: Long,

    @Column(name = "status", nullable = false)
    var status: String = "unpaid",

    @Column(name = "paid_at")
    var paidAt: OffsetDateTime? = null,

    @Column(name = "stripe_payment_intent_id")
    var stripePaymentIntentId: String? = null,

    @Column(name = "payment_method")
    var paymentMethod: String? = null // "stripe", "cash", etc.
)

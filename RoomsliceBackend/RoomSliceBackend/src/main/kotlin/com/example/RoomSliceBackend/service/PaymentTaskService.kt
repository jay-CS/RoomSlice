package com.example.RoomSliceBackend.service

import com.example.RoomSliceBackend.controller.CreatePaymentTaskRequest
import com.example.RoomSliceBackend.controller.UpdatePaymentTaskRequest
import com.example.RoomSliceBackend.entity.PaymentTaskEntity
import com.example.RoomSliceBackend.entity.PaymentShareEntity
import com.example.RoomSliceBackend.entity.PaymentStatus
import com.example.RoomSliceBackend.repository.PaymentTaskRepository
import com.example.RoomSliceBackend.repository.PaymentShareRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.OffsetDateTime
import java.util.UUID
import java.util.Optional

@Service
class PaymentTaskService(
    private val paymentTaskRepository: PaymentTaskRepository,
    private val paymentShareRepository: PaymentShareRepository
) {

    fun findById(id: UUID): Optional<PaymentTaskEntity> {
        return paymentTaskRepository.findById(id)
    }

    fun findByHouseholdId(householdId: UUID): List<PaymentTaskEntity> {
        return paymentTaskRepository.findByHouseholdId(householdId)
    }

    // Add method to find payment share
    fun findPaymentShareByTaskAndUser(taskId: UUID, userId: UUID): PaymentShareEntity? {
        return paymentShareRepository.findByPaymentTaskIdAndUserId(taskId, userId)
    }

    // Update markShareAsPaid to include Stripe payment ID
    @Transactional
    fun markShareAsPaid(
        paymentShareId: UUID,
        stripePaymentIntentId: String
    ): PaymentShareEntity {
        val share = paymentShareRepository.findById(paymentShareId)
            .orElseThrow { RuntimeException("Payment share not found") }

        share.status = "paid"
        share.paidAt = OffsetDateTime.now()
        share.stripePaymentIntentId = stripePaymentIntentId // Store Stripe ID

        return paymentShareRepository.save(share)
    }


    @Transactional
    fun createPaymentTask(request: CreatePaymentTaskRequest): PaymentTaskEntity {
        val paymentTask = PaymentTaskEntity(
            householdId = request.householdId,
            title = request.title,
            description = request.description,
            totalAmountCents = request.totalAmountCents,
            category = request.category,
            paidBy = request.paidBy,
            dueAt = request.dueAt,
            status = PaymentStatus.UNPAID
        )

        val savedPaymentTask = paymentTaskRepository.save(paymentTask)

        // Create payment shares for each user
        request.shares.forEach { shareRequest ->
            val paymentShare = PaymentShareEntity(
                paymentTaskId = savedPaymentTask.id,
                userId = shareRequest.userId,
                amountCents = shareRequest.amountCents
            )
            paymentShareRepository.save(paymentShare)
        }

        return savedPaymentTask
    }

    @Transactional
    fun updatePaymentTask(id: UUID, request: UpdatePaymentTaskRequest): PaymentTaskEntity {
        val existingPaymentTask = paymentTaskRepository.findById(id)
            .orElseThrow { RuntimeException("Payment task not found") }

        existingPaymentTask.apply {
            title = request.title
            description = request.description
            totalAmountCents = request.totalAmountCents
            category = request.category
            dueAt = request.dueAt
            updatedAt = OffsetDateTime.now()
            version += 1
        }

        return paymentTaskRepository.save(existingPaymentTask)
    }

    @Transactional
    fun deletePaymentTask(id: UUID) {
        if (!paymentTaskRepository.existsById(id)) {
            throw RuntimeException("Payment task not found")
        }
        paymentTaskRepository.deleteById(id)
    }

    @Transactional
    fun markPaymentShareAsPaid(id: UUID): PaymentShareEntity {
        val paymentShare = paymentShareRepository.findById(id).get()

        paymentShare.status = "paid"
        paymentShare.paidAt = OffsetDateTime.now()

        return paymentShareRepository.save(paymentShare)
    }

    fun getPaymentShares(paymentTaskId: UUID): List<PaymentShareEntity> {
        return paymentShareRepository.findByPaymentTaskId(paymentTaskId)
    }

    fun getUserPaymentShares(userId: UUID): List<PaymentShareEntity> {
        return paymentShareRepository.findByUserId(userId)
    }

    fun isOwner(paymentTaskId: UUID, userId: UUID): Boolean {
        val paymentTask = paymentTaskRepository.findById(paymentTaskId).orElse(null)
        return paymentTask?.paidBy == userId
    }
}

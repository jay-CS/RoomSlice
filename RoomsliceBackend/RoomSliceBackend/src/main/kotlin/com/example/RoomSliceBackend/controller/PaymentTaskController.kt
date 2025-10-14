package com.example.RoomSliceBackend.controller

import com.example.RoomSliceBackend.entity.PaymentShareEntity
import com.example.RoomSliceBackend.service.PaymentTaskService
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import org.springframework.web.server.ResponseStatusException
import java.time.OffsetDateTime
import java.util.UUID

data class CreatePaymentTaskRequest(
    val householdId: UUID,
    val title: String,
    val description: String?,
    val totalAmountCents: Long,
    val category: String,
    val paidBy: UUID,
    val dueAt: OffsetDateTime,
    val shares: List<PaymentShareRequest>
)

data class PaymentShareRequest(
    val userId: UUID,
    val amountCents: Long
)

data class UpdatePaymentTaskRequest(
    val title: String,
    val description: String?,
    val totalAmountCents: Long,
    val category: String,
    val dueAt: OffsetDateTime
)

// DTO for payment task with shares
data class PaymentTaskWithSharesResponse(
    val id: UUID,
    val householdId: UUID,
    val title: String,
    val description: String?,
    val totalAmountCents: Long,
    val category: String,
    val paidBy: UUID,
    val dueAt: OffsetDateTime,
    val status: String,
    val version: Int,
    val createdAt: OffsetDateTime,
    val updatedAt: OffsetDateTime,
    val paymentShares: List<PaymentShareInfo>
)

data class PaymentShareInfo(
    val id: UUID,
    val userId: UUID,
    val amountCents: Long,
    val status: String,
    val paidAt: OffsetDateTime?,
    val stripePaymentIntentId: String?,
    val paymentMethod: String?
)

@RestController
@RequestMapping("/api/payment-tasks")
class PaymentTaskController(private val paymentTaskService: PaymentTaskService) {

    @GetMapping("/{id}")
    fun getPaymentTask(@PathVariable id: UUID): ResponseEntity<PaymentTaskWithSharesResponse> {
        return try {
            val paymentTask = paymentTaskService.findById(id).orElseThrow { 
                ResponseStatusException(HttpStatus.NOT_FOUND, "Payment task not found") 
            }
            val shares = paymentTaskService.getPaymentShares(paymentTask.id)
            
            val response = PaymentTaskWithSharesResponse(
                id = paymentTask.id,
                householdId = paymentTask.householdId,
                title = paymentTask.title,
                description = paymentTask.description,
                totalAmountCents = paymentTask.totalAmountCents,
                category = paymentTask.category,
                paidBy = paymentTask.paidBy,
                dueAt = paymentTask.dueAt,
                status = paymentTask.status.name,
                version = paymentTask.version,
                createdAt = paymentTask.createdAt,
                updatedAt = paymentTask.updatedAt,
                paymentShares = shares.map { share ->
                    PaymentShareInfo(
                        id = share.id,
                        userId = share.userId,
                        amountCents = share.amountCents,
                        status = share.status,
                        paidAt = share.paidAt,
                        stripePaymentIntentId = share.stripePaymentIntentId,
                        paymentMethod = share.paymentMethod
                    )
                }
            )
            
            ResponseEntity.ok(response)
        } catch (e: ResponseStatusException) {
            throw e
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to retrieve payment task", e)
        }
    }

    @GetMapping("/household/{householdId}")
    fun getPaymentTasksByHousehold(@PathVariable householdId: UUID): ResponseEntity<List<PaymentTaskWithSharesResponse>> {
        return try {
            val paymentTasks = paymentTaskService.findByHouseholdId(householdId)
            val tasksWithShares = paymentTasks.map { paymentTask ->
                val shares = paymentTaskService.getPaymentShares(paymentTask.id)
                PaymentTaskWithSharesResponse(
                    id = paymentTask.id,
                    householdId = paymentTask.householdId,
                    title = paymentTask.title,
                    description = paymentTask.description,
                    totalAmountCents = paymentTask.totalAmountCents,
                    category = paymentTask.category,
                    paidBy = paymentTask.paidBy,
                    dueAt = paymentTask.dueAt,
                    status = paymentTask.status.name,
                    version = paymentTask.version,
                    createdAt = paymentTask.createdAt,
                    updatedAt = paymentTask.updatedAt,
                    paymentShares = shares.map { share ->
                        PaymentShareInfo(
                            id = share.id,
                            userId = share.userId,
                            amountCents = share.amountCents,
                            status = share.status,
                            paidAt = share.paidAt,
                            stripePaymentIntentId = share.stripePaymentIntentId,
                            paymentMethod = share.paymentMethod
                        )
                    }
                )
            }
            ResponseEntity.ok(tasksWithShares)
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to retrieve household payment tasks", e)
        }
    }

    @PostMapping("/create")
    fun createPaymentTask(@RequestBody request: CreatePaymentTaskRequest): ResponseEntity<PaymentTaskWithSharesResponse> {
        return try {
            val createdTask = paymentTaskService.createPaymentTask(request)
            val shares = paymentTaskService.getPaymentShares(createdTask.id)
            
            val response = PaymentTaskWithSharesResponse(
                id = createdTask.id,
                householdId = createdTask.householdId,
                title = createdTask.title,
                description = createdTask.description,
                totalAmountCents = createdTask.totalAmountCents,
                category = createdTask.category,
                paidBy = createdTask.paidBy,
                dueAt = createdTask.dueAt,
                status = createdTask.status.name,
                version = createdTask.version,
                createdAt = createdTask.createdAt,
                updatedAt = createdTask.updatedAt,
                paymentShares = shares.map { share ->
                    PaymentShareInfo(
                        id = share.id,
                        userId = share.userId,
                        amountCents = share.amountCents,
                        status = share.status,
                        paidAt = share.paidAt,
                        stripePaymentIntentId = share.stripePaymentIntentId,
                        paymentMethod = share.paymentMethod
                    )
                }
            )
            
            ResponseEntity.status(HttpStatus.CREATED).body(response)
        } catch (e: IllegalArgumentException) {
            throw ResponseStatusException(HttpStatus.BAD_REQUEST, e.message, e)
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to create payment task", e)
        }
    }

    @PostMapping("/mark-paid/{paymentShareId}")
    fun markPaymentShareAsPaid(@PathVariable paymentShareId: UUID): ResponseEntity<PaymentShareEntity> {
        return try {
            ResponseEntity.ok(paymentTaskService.markPaymentShareAsPaid(paymentShareId))
        } catch (e: RuntimeException) {
            throw ResponseStatusException(HttpStatus.NOT_FOUND, "Payment share not found", e)
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to mark payment share as paid", e)
        }
    }
}

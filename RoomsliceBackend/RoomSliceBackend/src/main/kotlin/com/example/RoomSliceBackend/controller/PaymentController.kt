package com.example.RoomSliceBackend.controller

import com.example.RoomSliceBackend.service.PaymentTaskService
import com.example.RoomSliceBackend.service.StripeService
import org.springframework.http.ResponseEntity
import org.springframework.http.HttpStatus
import org.springframework.web.bind.annotation.*
import org.springframework.web.server.ResponseStatusException
import java.util.UUID

data class CreatePaymentIntentRequest(
    val taskId: UUID,
    val userId: UUID
)

data class PaymentIntentResponse(
    val clientSecret: String,
    val paymentShareId: UUID,
    val amountCents: Long
)

data class ConfirmPaymentRequest(
    val taskId: UUID,
    val paymentShareId: UUID,
    val stripePaymentIntentId: String
)

@RestController
@RequestMapping("/api/payments")
class PaymentController(
    private val stripeService: StripeService,
    private val paymentTaskService: PaymentTaskService
) {

    @PostMapping("/create-intent")
    fun createPaymentIntent(@RequestBody request: CreatePaymentIntentRequest): ResponseEntity<PaymentIntentResponse> {
        return try {
            // Find the payment share for this user and task
            val paymentShare = paymentTaskService.findPaymentShareByTaskAndUser(
                request.taskId,
                request.userId
            ) ?: throw ResponseStatusException(HttpStatus.NOT_FOUND, "Payment share not found")

            // Ensure payment hasn't already been made
            if (paymentShare.status != "unpaid") {
                throw ResponseStatusException(HttpStatus.BAD_REQUEST, "Payment already completed")
            }

            // Create payment intent with Stripe
            val paymentIntent = stripeService.createPaymentIntent(
                amountCents = paymentShare.amountCents,
                paymentShareId = paymentShare.id,
                userId = request.userId,
                taskId = request.taskId
            )

            ResponseEntity.ok(
                PaymentIntentResponse(
                    clientSecret = paymentIntent.clientSecret!!,
                    paymentShareId = paymentShare.id,
                    amountCents = paymentShare.amountCents
                )
            )
        } catch (e: ResponseStatusException) {
            throw e
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to create payment intent", e)
        }
    }

    @PostMapping("/confirm")
    fun confirmPayment(@RequestBody request: ConfirmPaymentRequest): ResponseEntity<Map<String, String>> {
        return try {
            // Verify the payment with Stripe
            val paymentIntent = stripeService.retrievePaymentIntent(
                request.stripePaymentIntentId
            )

            if (paymentIntent.status == "succeeded") {
                // Update payment share status
                paymentTaskService.markShareAsPaid(
                    paymentShareId = request.paymentShareId,
                    stripePaymentIntentId = request.stripePaymentIntentId
                )

                ResponseEntity.ok(mapOf("status" to "success"))
            } else {
                throw ResponseStatusException(HttpStatus.BAD_REQUEST, "Payment not confirmed by Stripe")
            }
        } catch (e: ResponseStatusException) {
            throw e
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to confirm payment", e)
        }
    }

    @PostMapping("/webhook")
    fun handleWebhook(
        @RequestBody payload: String,
        @RequestHeader("Stripe-Signature") signature: String
    ): ResponseEntity<String> {
        return try {
            // Handle Stripe webhooks for payment confirmations
            // This is crucial for production to handle async payment confirmations
            ResponseEntity.ok("Webhook received")
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to process webhook", e)
        }
    }
}
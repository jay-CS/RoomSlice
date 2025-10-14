package com.example.RoomSliceBackend.service
import com.stripe.Stripe
import com.stripe.model.PaymentIntent
import com.stripe.param.PaymentIntentCreateParams
import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Service
import java.util.UUID

@Service
class StripeService(
    @Value("\${stripe.secret-key}") private val stripeSecretKey: String
) {

    init {
        Stripe.apiKey = stripeSecretKey
    }

    /**
     * Create a payment intent for a payment share
     */
    fun createPaymentIntent(
        amountCents: Long,
        paymentShareId: UUID,
        userId: UUID,
        taskId: UUID
    ): PaymentIntent {
        val params = PaymentIntentCreateParams.builder()
            .setAmount(amountCents)
            .setCurrency("usd")
            .setAutomaticPaymentMethods(
                PaymentIntentCreateParams.AutomaticPaymentMethods.builder()
                    .setEnabled(true)
                    .build()
            )
            .putMetadata("payment_share_id", paymentShareId.toString())
            .putMetadata("user_id", userId.toString())
            .putMetadata("task_id", taskId.toString())
            .setDescription("Payment for task: $taskId")
            .build()

        return PaymentIntent.create(params)
    }

    /**
     * Retrieve a payment intent by ID
     */
    fun retrievePaymentIntent(paymentIntentId: String): PaymentIntent {
        return PaymentIntent.retrieve(paymentIntentId)
    }

    /**
     * Cancel a payment intent
     */
    fun cancelPaymentIntent(paymentIntentId: String): PaymentIntent {
        val paymentIntent = PaymentIntent.retrieve(paymentIntentId)
        return paymentIntent.cancel()
    }
}
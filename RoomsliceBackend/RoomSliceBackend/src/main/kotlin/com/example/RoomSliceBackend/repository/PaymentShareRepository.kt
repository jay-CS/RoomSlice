package com.example.RoomSliceBackend.repository

import com.example.RoomSliceBackend.entity.PaymentShareEntity
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.data.repository.query.Param
import java.util.UUID
import org.springframework.stereotype.Repository

@Repository
interface PaymentShareRepository: JpaRepository<PaymentShareEntity, UUID> {

    fun findByPaymentTaskId(paymentTaskId: UUID): List<PaymentShareEntity>

    fun findByUserId(userId: UUID): List<PaymentShareEntity>

    fun findByPaymentTaskIdAndUserId(paymentTaskId: UUID, userId: UUID): PaymentShareEntity?
}

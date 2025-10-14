package com.example.RoomSliceBackend.entity;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties
import jakarta.persistence.*
import java.time.OffsetDateTime
import java.util.UUID

@JsonIgnoreProperties(value = ["hibernateLazyInitializer", "handler"])
@Entity @Table(name = "users")
data class UserEntity(
    @Id
    val id: UUID,
    @Column(nullable = false)
    var name: String,
    @Column(nullable = false)
    var email: String,
    @Column(nullable = true)
    var image: String?,
    @Column(nullable = false)
    val createdAt: OffsetDateTime,
    @Column(nullable = false)
    var updatedAt: OffsetDateTime,
    @Column(nullable = false)
    var password: String,
    @Column(nullable = true)
    var phone: String,
    @Column(nullable = true)
    var householdId: UUID?,
)
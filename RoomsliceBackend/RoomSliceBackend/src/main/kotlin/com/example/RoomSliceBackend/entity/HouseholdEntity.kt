package com.example.RoomSliceBackend.entity;
import jakarta.persistence.*
import java.time.OffsetDateTime
import java.util.UUID

@Entity @Table(name = "households")
data class HouseholdEntity(
    @Id
    val id: UUID,
    @Column(nullable = false)
    var name: String,
    @Column(nullable = false, unique = true, length = 6, name = "household_code")
    var householdCode: String,
    @Column(nullable = true)
    var createdAt: OffsetDateTime,
)

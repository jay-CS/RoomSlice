package com.example.RoomSliceBackend.entity

import jakarta.persistence.*
import java.io.Serializable
import java.util.UUID

@Entity
@Table(name = "household_memberships")
data class HouseholdMembershipEntity(

    @EmbeddedId
    val id: HouseholdMembershipId,

    @Column(nullable = false)
    var role: String,

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("householdId") // ties householdId from embedded id
    @JoinColumn(name = "household_id")
    var household: HouseholdEntity? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("userId") // ties userId from embedded id
    @JoinColumn(name = "user_id")
    var user: UserEntity? = null
)

@Embeddable
data class HouseholdMembershipId(
    @Column(name = "household_id")
    val householdId: UUID,

    @Column(name = "user_id")
    val userId: UUID
) : Serializable
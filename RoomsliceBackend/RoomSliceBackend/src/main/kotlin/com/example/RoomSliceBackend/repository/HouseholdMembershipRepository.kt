package com.example.RoomSliceBackend.repository;

import com.example.RoomSliceBackend.entity.HouseholdMembershipEntity
import com.example.RoomSliceBackend.entity.HouseholdMembershipId
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.data.repository.query.Param
import java.util.UUID
import org.springframework.stereotype.Repository

@Repository
interface HouseholdMembershipRepository: JpaRepository<HouseholdMembershipEntity, HouseholdMembershipId> {

    // --- Using the embedded-id path ---
    fun findAllById_HouseholdId(householdId: UUID): List<HouseholdMembershipEntity>
    fun findAllById_UserId(userId: UUID): List<HouseholdMembershipEntity>
    fun findById_HouseholdIdAndId_UserId(
        householdId: UUID,
        userId: UUID
    ): HouseholdMembershipEntity?

    // --- Using association paths (works great with @MapsId) ---
    fun findAllByHousehold_Id(householdId: UUID): List<HouseholdMembershipEntity>
    fun findAllByUser_Id(userId: UUID): List<HouseholdMembershipEntity>
    fun findByHousehold_IdAndUser_Id(
        householdId: UUID,
        userId: UUID
    ): HouseholdMembershipEntity?

}

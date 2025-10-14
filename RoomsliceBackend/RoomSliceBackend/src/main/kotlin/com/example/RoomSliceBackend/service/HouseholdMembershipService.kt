package com.example.RoomSliceBackend.service;

import com.example.RoomSliceBackend.entity.HouseholdMembershipEntity
import com.example.RoomSliceBackend.entity.HouseholdMembershipId
import com.example.RoomSliceBackend.entity.UserEntity
import com.example.RoomSliceBackend.repository.HouseholdMembershipRepository
import com.example.RoomSliceBackend.repository.UserRepository
import org.springframework.stereotype.Service
import java.util.UUID

@Service
class HouseholdMembershipService(
    private val householdMembershipRepository: HouseholdMembershipRepository,
    private val userRepository: UserRepository,
    private val householdService: HouseholdService,
) {

    fun getHouseholdMembers(householdId: UUID): List<UserEntity> {
        val memberships = householdMembershipRepository.findAllById_HouseholdId(householdId)
        return memberships.mapNotNull { membership ->
            userRepository.findById(membership.id.userId).orElse(null)
        }

    }

    fun addUserToHousehold(householdId: UUID, userId: UUID, role: String = "member"): HouseholdMembershipEntity {
        // Fetch the actual entities
        val household = householdService.findById(householdId)
            .orElseThrow { RuntimeException("Household not found") }

        val user = userRepository.findById(userId)
            .orElseThrow { RuntimeException("User not found") }

        val membershipId = HouseholdMembershipId(householdId, userId)
        val membership = HouseholdMembershipEntity(
            id = membershipId,
            role = role,
            household = household,
            user = user
        )
        return householdMembershipRepository.save(membership)
    }

    fun removeUserFromHousehold(householdId: UUID, userId: UUID): Unit {
        val membershipId = HouseholdMembershipId(householdId, userId)
        householdMembershipRepository.deleteById(membershipId)
    }

    fun updateUserRole(householdId: UUID, userId: UUID, newRole: String): HouseholdMembershipEntity {
        val membership = householdMembershipRepository.findById_HouseholdIdAndId_UserId(householdId, userId)
            ?: throw RuntimeException("Membership not found")
        
        membership.role = newRole
        return householdMembershipRepository.save(membership)
    }

    fun getUserRoleInHousehold(householdId: UUID, userId: UUID): String? {
        val membership = householdMembershipRepository.findByHousehold_IdAndUser_Id(householdId, userId)
        return membership?.role
    }
}

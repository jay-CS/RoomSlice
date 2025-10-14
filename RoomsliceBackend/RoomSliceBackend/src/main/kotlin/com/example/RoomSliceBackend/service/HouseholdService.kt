package com.example.RoomSliceBackend.service;

import com.example.RoomSliceBackend.controller.CreateHouseholdRequest
import com.example.RoomSliceBackend.controller.UpdateHouseholdRequest
import com.example.RoomSliceBackend.entity.HouseholdEntity
import com.example.RoomSliceBackend.repository.HouseholdRepository
import org.springframework.stereotype.Service
import java.time.OffsetDateTime
import java.util.UUID
import java.util.Optional

@Service
class HouseholdService(private val householdRepository: HouseholdRepository) {

    fun findById(id: UUID): Optional<HouseholdEntity> {
        return householdRepository.findById(id)
    }

    fun findByHouseholdCode(householdCode: String): Optional<HouseholdEntity> {
        return householdRepository.findByHouseholdCode(householdCode)
    }

    fun createHousehold(household: CreateHouseholdRequest): HouseholdEntity {
        // Validate that household code is 6 digits
        if (household.householdCode == null || household.householdCode.length != 6 || !household.householdCode.matches(Regex("\\d{6}"))) {
            throw IllegalArgumentException("Household code must be exactly 6 digits")
        }

        // Check if code already exists
        if (householdRepository.existsByHouseholdCode(household.householdCode)) {
            throw IllegalArgumentException("Household code already exists")
        }

        val newHousehold = HouseholdEntity(
            id = UUID.randomUUID(),
            name = household.name,
            householdCode = household.householdCode,
            createdAt = OffsetDateTime.now(),
        )
        return householdRepository.save<HouseholdEntity>(newHousehold)
    }

    fun updateHousehold(id: UUID, household: UpdateHouseholdRequest): HouseholdEntity {
        val existingHousehold = householdRepository.findById(id)

        if (existingHousehold.isEmpty) {
            throw RuntimeException("Household not found")
        }
        
        if (existingHousehold.isPresent) {
            existingHousehold.get().name = household.name
        }
        val savedEntity = householdRepository.save<HouseholdEntity>(existingHousehold.get())
        return savedEntity
    }

    fun deleteHousehold(id: UUID): Unit {
        return householdRepository.deleteById(id)
    }
}

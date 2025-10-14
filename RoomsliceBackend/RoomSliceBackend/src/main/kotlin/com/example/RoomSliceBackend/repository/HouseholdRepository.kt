package com.example.RoomSliceBackend.repository;

import com.example.RoomSliceBackend.entity.HouseholdEntity
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.data.repository.query.Param
import java.util.UUID
import java.util.Optional
import org.springframework.stereotype.Repository

@Repository
interface HouseholdRepository: JpaRepository<HouseholdEntity, UUID> {
    @Query("SELECT h FROM HouseholdEntity h WHERE h.householdCode = :householdCode")
    fun findByHouseholdCode(@Param("householdCode") householdCode: String): Optional<HouseholdEntity>

    @Query("SELECT CASE WHEN COUNT(h) > 0 THEN true ELSE false END FROM HouseholdEntity h WHERE h.householdCode = :householdCode")
    fun existsByHouseholdCode(@Param("householdCode") householdCode: String): Boolean

}

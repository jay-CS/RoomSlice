package com.example.RoomSliceBackend.controller;
import com.example.RoomSliceBackend.entity.HouseholdEntity
import com.example.RoomSliceBackend.entity.UserEntity
import com.example.RoomSliceBackend.service.HouseholdService
import com.example.RoomSliceBackend.service.HouseholdMembershipService
import org.springframework.http.HttpStatus
import org.springframework.web.bind.annotation.*
import org.springframework.http.ResponseEntity
import org.springframework.web.server.ResponseStatusException
import java.util.UUID
import java.util.Optional

data class CreateHouseholdRequest(
    val name: String,
    val householdCode: String,
    val description: String?
)

data class UpdateHouseholdRequest(
    val name: String,
    val description: String?
)

@RestController
@RequestMapping("/api/households")
class HouseholdController(
    private val householdService: HouseholdService,
    private val householdMembershipService: HouseholdMembershipService
) {

    @GetMapping("/{id}")
    fun getHousehold(@PathVariable id: UUID): ResponseEntity<Optional<HouseholdEntity>> {
        return try {
            ResponseEntity.ok(householdService.findById(id))
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to retrieve household", e)
        }
    }

    @GetMapping("/code/{householdCode}")
    fun getHouseholdByCode(@PathVariable householdCode: String): ResponseEntity<HouseholdEntity> {
        return try {
            val household = householdService.findByHouseholdCode(householdCode)
            if (household.isPresent) {
                ResponseEntity.ok(household.get())
            } else {
                throw ResponseStatusException(HttpStatus.NOT_FOUND, "Household with code $householdCode not found")
            }
        } catch (e: ResponseStatusException) {
            throw e
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to retrieve household by code", e)
        }
    }

    @PostMapping("/create")
    fun createHousehold(@RequestBody household: CreateHouseholdRequest): ResponseEntity<HouseholdEntity> {
        return try {
            ResponseEntity.ok(householdService.createHousehold(household))
        } catch (e: IllegalArgumentException) {
            throw ResponseStatusException(HttpStatus.BAD_REQUEST, e.message, e)
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to create household", e)
        }
    }

    @PutMapping("/{id}")
    fun updateHousehold(@PathVariable id: UUID, @RequestBody household: UpdateHouseholdRequest): ResponseEntity<HouseholdEntity> {
        return try {
            ResponseEntity.ok(householdService.updateHousehold(id, household))
        } catch (e: RuntimeException) {
            throw ResponseStatusException(HttpStatus.NOT_FOUND, "Household not found", e)
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to update household", e)
        }
    }

    @DeleteMapping("/{id}")
    fun deleteHousehold(@PathVariable id: UUID): ResponseEntity<Unit> {
        return try {
            householdService.deleteHousehold(id)
            ResponseEntity.noContent().build()
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to delete household", e)
        }
    }

    @GetMapping("/{id}/members")
    fun getHouseholdMembers(@PathVariable id: UUID): ResponseEntity<List<UserEntity>> {
        return try {
            ResponseEntity.ok(householdMembershipService.getHouseholdMembers(id))
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to retrieve household members", e)
        }
    }

    @PostMapping("/join-by-code")
    fun joinHouseholdByCode(@RequestBody request: JoinByCodeRequest): ResponseEntity<HouseholdEntity> {
        return try {
            val household = householdService.findByHouseholdCode(request.householdCode)
            if (household.isPresent) {
                householdMembershipService.addUserToHousehold(household.get().id, request.userId, "member")
                ResponseEntity.ok(household.get())
            } else {
                throw ResponseStatusException(HttpStatus.NOT_FOUND, "Household with code ${request.householdCode} not found")
            }
        } catch (e: ResponseStatusException) {
            throw e
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to join household", e)
        }
    }
}

data class JoinByCodeRequest(
    val householdCode: String,
    val userId: UUID
)

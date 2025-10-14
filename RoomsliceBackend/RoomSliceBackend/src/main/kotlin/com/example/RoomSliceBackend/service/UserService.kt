package com.example.RoomSliceBackend.service;

import com.example.RoomSliceBackend.controller.RegisterReq
import com.example.RoomSliceBackend.controller.UpdateUserRequest
import com.example.RoomSliceBackend.entity.UserEntity
import com.example.RoomSliceBackend.entity.HouseholdEntity
import com.example.RoomSliceBackend.repository.UserRepository
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder
import org.springframework.stereotype.Service
import java.time.OffsetDateTime
import java.util.UUID
import java.util.Optional

@Service
class UserService(
    private val userRepository: UserRepository,
    private val householdService: HouseholdService,
    private val householdMembershipService: HouseholdMembershipService
) {

    fun findByEmail(email: String): Optional<UserEntity> {
        return userRepository.findByEmail(email)
    }

    fun findById(id: UUID): Optional<UserEntity> {
        return userRepository.findById(id)
    }

    fun createUser(req: RegisterReq): UserEntity {
        val newUser = UserEntity(
            id = UUID.randomUUID(),
            name = req.name,
            email = req.email,
            image = req.image,
            createdAt = OffsetDateTime.now(),
            updatedAt = OffsetDateTime.now(),
            phone = req.phone,
            password = req.password,
            householdId = null,
        )
        return userRepository.save<UserEntity>(newUser)
    }

    fun upsertGoogleUser(email: String, name: String, image: String?): UserEntity {
        val opt = userRepository.findByEmail(email)
        if (opt.isPresent) {
            val u = opt.get()
            var dirty = false
            if (!name.isNullOrBlank() && u.name != name) { u.name = name; dirty = true }
            if (!image.isNullOrBlank() && u.image != image) { u.image = image; dirty = true }
            if (dirty) return userRepository.save(u)
            return u
        } else {
            val now = OffsetDateTime.now()
            val user = UserEntity(
                id = UUID.randomUUID(),
                name = name,
                email = email,
                image = image,
                createdAt = now,
                updatedAt = now,
                password = BCryptPasswordEncoder().encode(UUID.randomUUID().toString()), // not used
                phone = "",
                householdId = null
            )
            return userRepository.save(user)
        }
    }

    fun updateUser(id: UUID, user: UpdateUserRequest) : UserEntity {
        val updatedUser = userRepository.findById(id)

        if (updatedUser.isEmpty) {
            throw RuntimeException("User not found")
        }
        
        if (updatedUser.isPresent) {
            updatedUser.get().name = user.name
            updatedUser.get().email = user.email
            updatedUser.get().image = user.image ?: updatedUser.get().image
            updatedUser.get().phone = user.phone
            updatedUser.get().password = user.password
            updatedUser.get().updatedAt = OffsetDateTime.now()
        }
        val savedEntity = userRepository.save<UserEntity>(updatedUser.get())
        return savedEntity
    }

    fun deleteUser(id: UUID): Unit {
        return userRepository.deleteById(id)
    }


    fun removeUserFromHousehold(userId: UUID): UserEntity {
        val user = findById(userId).orElseThrow { RuntimeException("User not found") }
        user.householdId = null
        return userRepository.save(user)
    }

    fun getUserHousehold(userId: UUID): Optional<HouseholdEntity> {
        val user = findById(userId).orElseThrow { RuntimeException("User not found") }
        return if (user.householdId != null) {
            householdService.findById(user.householdId!!)
        } else {
            Optional.empty()
        }
    }

}

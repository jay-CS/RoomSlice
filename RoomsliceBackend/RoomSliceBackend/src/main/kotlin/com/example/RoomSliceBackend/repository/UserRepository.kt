package com.example.RoomSliceBackend.repository;

import com.example.RoomSliceBackend.entity.UserEntity
import org.springframework.data.jpa.repository.JpaRepository
import java.util.UUID
import java.util.Optional
import org.springframework.stereotype.Repository
import java.awt.Image

@Repository
interface UserRepository: JpaRepository<UserEntity, UUID> {
    fun findByEmail(email: String): Optional<UserEntity>
}

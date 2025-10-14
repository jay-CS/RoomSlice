package com.example.RoomSliceBackend.service

import com.example.RoomSliceBackend.repository.UserRepository
import org.springframework.security.core.authority.SimpleGrantedAuthority
import org.springframework.security.core.userdetails.UserDetails
import org.springframework.security.core.userdetails.UserDetailsService
import org.springframework.security.core.userdetails.UsernameNotFoundException
import org.springframework.security.core.userdetails.User as SecUser
import org.springframework.stereotype.Service

@Service
class AppUserDetailsService(private val userRepo: UserRepository) : UserDetailsService {
    override fun loadUserByUsername(username: String): UserDetails {
        val user = userRepo.findByEmail(username).orElseThrow { UsernameNotFoundException(username) }
        val authorities = listOf(SimpleGrantedAuthority("ROLE_USER"))
        return SecUser(user.email, user.password, authorities)
    }
}
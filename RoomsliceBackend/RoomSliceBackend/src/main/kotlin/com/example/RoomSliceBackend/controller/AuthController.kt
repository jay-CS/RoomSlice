package com.example.RoomSliceBackend.controller

import com.example.RoomSliceBackend.entity.UserEntity
import com.example.RoomSliceBackend.entity.HouseholdEntity
import com.example.RoomSliceBackend.service.JwtService
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier
import com.google.api.client.http.javanet.NetHttpTransport
import com.google.api.client.json.gson.GsonFactory
import org.springframework.beans.factory.annotation.Value
import org.springframework.http.ResponseEntity
import org.springframework.http.HttpStatus
import org.springframework.security.authentication.AuthenticationManager
import org.springframework.security.authentication.BadCredentialsException
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken
import org.springframework.security.core.userdetails.UserDetailsService
import org.springframework.web.bind.annotation.*
import org.springframework.web.server.ResponseStatusException

data class LoginReq(val username: String, val password: String)
data class AuthRes(
    val accessToken: String,
    val refreshToken: String,
    val tokenType: String = "Bearer",
    val user: UserEntity,
    val household: HouseholdEntity?
)

data class RegisterReq(
    val name: String,
    val email: String,
    val image: String? = null,
    val phone: String,
    val password: String
)
data class UpdateUserRequest(
    val name: String,
    val email: String,
    val image: String?,
    val phone: String,
    val password: String
)


@RestController
@RequestMapping("/auth")
class AuthController(
    private val authManager: AuthenticationManager,
    private val jwt: JwtService,
    private val uds: UserDetailsService,
    private val userService: com.example.RoomSliceBackend.service.UserService,
    @Value("\${google.clientId}") private val clientId: String
) {
    data class ForgotReq(val email: String)
    data class GoogleReq(val idToken: String)

    @PostMapping("/register")
    fun register(@RequestBody body: RegisterReq): ResponseEntity<AuthRes> {
        return try {
            val created = userService.createUser(body)
            
            // Get household if user has one
            val household = if (created.householdId != null) {
                userService.getUserHousehold(created.id).orElse(null)
            } else null
            
            // Generate tokens
            val roles = listOf("USER")
            val access = jwt.generateAccessToken(created.email, roles)
            val refresh = jwt.generateRefreshToken(created.email)
            
            ResponseEntity.ok(AuthRes(access, refresh, "Bearer", created, household))
        } catch (e: IllegalArgumentException) {
            throw ResponseStatusException(HttpStatus.BAD_REQUEST, e.message, e)
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to register user", e)
        }
    }

    @PostMapping("/google")
    fun loginWithGoogle(
        @RequestBody body: GoogleReq,
        @Value("\${google.clientId}") googleClientId: String
    ): ResponseEntity<AuthRes> {
        return try {
            val verifier = GoogleIdTokenVerifier.Builder(
                NetHttpTransport(),
                GsonFactory.getDefaultInstance()
            )
                .setAudience(listOf(googleClientId))
                .build()

            val token = verifier.verify(body.idToken) ?: throw BadCredentialsException("Invalid Google token")
            val payload = token.payload

            val email = payload.email
            val name = (payload["name"] as? String) ?: email.substringBefore("@")
            val picture = payload["picture"] as? String

            val userEntity = userService.upsertGoogleUser(email = email, name = name, image = picture)

            val household = if (userEntity.householdId != null) {
                userService.getUserHousehold(userEntity.id).orElse(null)
            } else null

            val roles = listOf("USER")
            val access = jwt.generateAccessToken(email, roles)
            val refresh = jwt.generateRefreshToken(email)

            ResponseEntity.ok(AuthRes(access, refresh, "Bearer", userEntity, household))
        } catch (e: BadCredentialsException) {
            throw ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid Google token", e)
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to authenticate with Google", e)
        }
    }

    @PostMapping("/forgot-password")
    fun forgotPassword(@RequestBody body: ForgotReq): ResponseEntity<Map<String, String>> {
        return try {
            val userOpt = userService.findByEmail(body.email)
            if (userOpt.isEmpty) {
                throw ResponseStatusException(HttpStatus.NOT_FOUND, "User with email ${body.email} not found")
            }
            // TODO: trigger email with token here
            ResponseEntity.ok(mapOf("message" to "Password reset instructions sent"))
        } catch (e: ResponseStatusException) {
            throw e
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to process forgot password request", e)
        }
    }

    @PostMapping("/login")
    fun login(@RequestBody body: LoginReq): ResponseEntity<AuthRes> {
        return try {
            println("HITT")
            val auth = UsernamePasswordAuthenticationToken(body.username, body.password)
            authManager.authenticate(auth)

            val user = uds.loadUserByUsername(body.username)
            val userEntityOpt = userService.findByEmail(body.username)
            if (userEntityOpt.isEmpty) throw BadCredentialsException("User not found")
            val userEntity = userEntityOpt.get()
            val household = if (userEntity.householdId != null) {
                userService.getUserHousehold(userEntity.id).orElse(null)
            } else null

            val roles = user.authorities.map { it.authority.removePrefix("ROLE_") }
            val access = jwt.generateAccessToken(user.username, roles)
            val refresh = jwt.generateRefreshToken(user.username)
            ResponseEntity.ok(AuthRes(access, refresh, "Bearer", userEntity, household))
        } catch (e: BadCredentialsException) {
            throw ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid credentials", e)
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to login", e)
        }
    }

    @PostMapping("/refresh")
    fun refresh(@RequestHeader("Authorization") bearer: String?): ResponseEntity<AuthRes> {
        return try {
            val token = bearer?.removePrefix("Bearer ") ?: throw BadCredentialsException("Missing token")
            val claims = jwt.parseAndValidateToken(token)
            val username = claims.subject
            val userEntityOpt = userService.findByEmail(username)
            if (userEntityOpt.isEmpty) throw BadCredentialsException("User not found")
            val userEntity = userEntityOpt.get()
            val household = if (userEntity.householdId != null) {
                userService.getUserHousehold(userEntity.id).orElse(null)
            } else null
            val access = jwt.generateAccessToken(username, emptyList())
            val refresh = jwt.generateRefreshToken(username)
            ResponseEntity.ok(AuthRes(access, refresh, "Bearer", userEntity, household))
        } catch (e: BadCredentialsException) {
            throw ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid or expired token", e)
        } catch (e: Exception) {
            throw ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to refresh token", e)
        }
    }
}
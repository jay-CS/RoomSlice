package com.example.RoomSliceBackend.service

import com.nimbusds.jose.JOSEObjectType
import com.nimbusds.jose.JWSAlgorithm
import com.nimbusds.jose.JWSHeader
import com.nimbusds.jose.crypto.MACSigner
import com.nimbusds.jose.crypto.MACVerifier
import com.nimbusds.jwt.JWTClaimsSet
import com.nimbusds.jwt.SignedJWT
import org.springframework.beans.factory.annotation.Value
import org.springframework.security.authentication.BadCredentialsException
import org.springframework.stereotype.Service
import java.time.Instant
import java.util.Date
import java.util.UUID
import javax.crypto.spec.SecretKeySpec

@Service
class JwtService(
    @Value("\${security.jwt.secret}") private val secret: String,
    @Value("\${security.jwt.issuer:roomslice}") private val issuer: String,
    @Value("\${security.jwt.access-ttl-seconds:900}") private val accessTtl: Long,
    @Value("\${security.jwt.refresh-ttl-seconds:2592000}") private val refreshTtl: Long,
    ) {

    private val hmacKey = SecretKeySpec(secret.toByteArray(),"HmacSHA256")

    fun generateAccessToken(username: String, roles: Collection<String>, jti: String = UUID.randomUUID().toString()): String
    {
        return buildToken(username, emptyList(), jti, accessTtl)
    }

    fun generateRefreshToken(username: String, jti: String = UUID.randomUUID().toString()): String
    {
        return buildToken(username, emptyList(), jti, refreshTtl, claimExtras = emptyMap(), subjectOnly = true)
    }

    fun buildToken(
        username: String,
        roles: Collection<String>,
        jti: String,
        ttlSeconds: Long,
        claimExtras: Map<String,Any?> = emptyMap(),
        subjectOnly : Boolean = false
    ): String {
        val now = Instant.now()
        val header = JWSHeader.Builder(JWSAlgorithm.HS256).type(JOSEObjectType.JWT).build()
        val claims = JWTClaimsSet.Builder()
            .issuer(issuer)
            .subject(username)
            .issueTime(Date.from(now    ))
            .expirationTime(Date.from(now.plusSeconds(ttlSeconds)))
            .jwtID(jti)
            .apply({
                if(!subjectOnly) claim("roles" , roles)
                claimExtras.forEach {  (k,v) -> claim(k,v)}
            })
            .build()

        val signed = SignedJWT(header,claims).apply{
            sign(MACSigner(hmacKey))
        }
        return signed.serialize()
    }

    fun parseAndValidateToken(token: String): JWTClaimsSet {

        val jwt = SignedJWT.parse(token)
        jwt.verify(MACVerifier(hmacKey)) || throw BadCredentialsException("Invalid Signature")
        val claims = jwt.jwtClaimsSet
        if(claims.expirationTime.toInstant().isBefore(Instant.now())) {
            throw BadCredentialsException("Token expired")
        }
        return claims
    }
}
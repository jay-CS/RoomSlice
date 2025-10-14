package com.example.RoomSliceBackend.config

import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import org.springframework.web.cors.CorsConfiguration
import org.springframework.web.cors.UrlBasedCorsConfigurationSource
import org.springframework.web.filter.CorsFilter

@Configuration
class CorsConfig {
    @Bean
    fun corsFilter(): CorsFilter {
        val cfg = CorsConfiguration().apply {
            allowedOrigins = listOf("http://localhost:19006", "http://localhost:5173", "http://192.168.1.12:5173")
            allowedMethods = listOf("GET","POST","PUT","DELETE","PATCH","OPTIONS")
            allowedHeaders = listOf("*")
            allowCredentials = true
        }
        val src = UrlBasedCorsConfigurationSource()
        src.registerCorsConfiguration("/**", cfg)
        return CorsFilter(src)
    }
}
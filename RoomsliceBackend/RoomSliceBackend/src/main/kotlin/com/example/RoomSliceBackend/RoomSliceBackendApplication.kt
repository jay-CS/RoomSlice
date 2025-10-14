package com.example.RoomSliceBackend

import org.springframework.boot.autoconfigure.SpringBootApplication
import org.springframework.boot.runApplication
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder

@SpringBootApplication
class RoomSliceBackendApplication

fun main(args: Array<String>) {
	println("Starting RoomSliceBackendApplication")
	println(BCryptPasswordEncoder().encode("11111111"))
    println(BCryptPasswordEncoder().encode("snoozey223"))
	runApplication<RoomSliceBackendApplication>(*args)
}
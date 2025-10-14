package com.example.RoomSliceBackend.utils

import java.time.OffsetDateTime
import java.time.format.DateTimeFormatter
import java.time.format.DateTimeParseException

object DateUtils {
    
    // Standard ISO 8601 formatter for parsing dates like "2025-10-02T21:53:15.902686Z"
    private val ISO_OFFSET_DATE_TIME_FORMATTER: DateTimeFormatter = DateTimeFormatter.ISO_OFFSET_DATE_TIME
    
    // Alternative formatter for dates without timezone (assumes UTC)
    private val ISO_LOCAL_DATE_TIME_FORMATTER: DateTimeFormatter = DateTimeFormatter.ISO_LOCAL_DATE_TIME
    
    /**
     * Parse an ISO 8601 date string to OffsetDateTime
     * Handles formats like:
     * - "2025-10-02T21:53:15.902686Z"
     * - "2025-10-02T21:53:15.902686+00:00"
     * - "2025-10-02T21:53:15Z"
     * - "2025-10-02T21:53:15"
     * 
     * @param dateString The ISO date string to parse
     * @return OffsetDateTime object or null if parsing fails
     */
    fun parseIsoDate(dateString: String?): OffsetDateTime? {
        if (dateString.isNullOrBlank()) {
            return null
        }
        
        return try {
            // Try parsing with timezone first
            OffsetDateTime.parse(dateString, ISO_OFFSET_DATE_TIME_FORMATTER)
        } catch (e: DateTimeParseException) {
            try {
                // If that fails, try parsing as local datetime and assume UTC
                val localDateTime = java.time.LocalDateTime.parse(dateString, ISO_LOCAL_DATE_TIME_FORMATTER)
                localDateTime.atOffset(java.time.ZoneOffset.UTC)
            } catch (e2: DateTimeParseException) {
                // If both fail, return null
                null
            }
        }
    }
    
    /**
     * Parse an ISO 8601 date string to OffsetDateTime with a default value
     * 
     * @param dateString The ISO date string to parse
     * @param default The default value to return if parsing fails
     * @return OffsetDateTime object or the default value
     */
    fun parseIsoDateWithDefault(dateString: String?, default: OffsetDateTime = OffsetDateTime.now()): OffsetDateTime {
        return parseIsoDate(dateString) ?: default
    }
    
    /**
     * Format an OffsetDateTime to ISO 8601 string
     * 
     * @param dateTime The OffsetDateTime to format
     * @return ISO 8601 formatted string
     */
    fun formatToIsoString(dateTime: OffsetDateTime): String {
        return dateTime.format(ISO_OFFSET_DATE_TIME_FORMATTER)
    }
    
    /**
     * Check if a date string is a valid ISO 8601 format
     * 
     * @param dateString The date string to validate
     * @return true if valid, false otherwise
     */
    fun isValidIsoDate(dateString: String?): Boolean {
        return parseIsoDate(dateString) != null
    }
    
    /**
     * Parse multiple date strings and return the first valid one
     * 
     * @param dateStrings Array of date strings to try parsing
     * @return First valid OffsetDateTime or null if none are valid
     */
    fun parseFirstValidDate(vararg dateStrings: String?): OffsetDateTime? {
        for (dateString in dateStrings) {
            val parsed = parseIsoDate(dateString)
            if (parsed != null) {
                return parsed
            }
        }
        return null
    }
}

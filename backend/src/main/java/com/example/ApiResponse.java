package com.example;

import java.util.Map;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record ApiResponse<T>(
        boolean success,
        String message,
        T data,
        Map<String, Object> meta) {

    public static <T> ApiResponse<T> success(String message, T data, Map<String, Object> meta) {
        return new ApiResponse<>(true, message, data, meta);
    }

    public static <T> ApiResponse<T> success(String message, T data) {
        return success(message, data, Map.of());
    }

    public static <T> ApiResponse<T> error(String message, Map<String, Object> meta) {
        return new ApiResponse<>(false, message, null, meta);
    }

    public static <T> ApiResponse<T> error(String message) {
        return error(message, Map.of());
    }
}

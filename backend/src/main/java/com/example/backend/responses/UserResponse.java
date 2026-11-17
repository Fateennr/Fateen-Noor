package com.example.backend.responses;

import com.example.backend.model.User;

public record UserResponse(
        String username,
        String email,
        User.Role role
) {
}

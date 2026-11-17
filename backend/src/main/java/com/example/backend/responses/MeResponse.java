package com.example.backend.responses;

import com.example.backend.model.User;
public record MeResponse(
        String username,
        String email,
        User.Role role,
        boolean enabled,
        boolean accountNonExpired,
        boolean accountNonLocked,
        boolean credentialsNonExpired
) {
}
package com.example.backend.model;

import org.springframework.security.core.userdetails.UserDetails;

public interface EmailUserDetails extends UserDetails {
    String getEmail();
}

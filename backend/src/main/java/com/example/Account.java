package com.example;

public record Account(long id, String username, String passwordHash, Role role) {
}

package com.example;

import java.time.Instant;

public record Blog(
        long id,
        String title,
        String content,
        String author,
        Instant createdAt,
        Instant updatedAt) {
}
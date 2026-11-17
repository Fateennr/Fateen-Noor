package com.example.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@RestController
public class PrintController {

    private final Logger logger = LoggerFactory.getLogger(getClass().getName());

    @GetMapping("/test")
    public String showOutput() {
        String message = "Hello from Spring Boot!";
        logger.info("hello logger");
        return message;             
    }
}

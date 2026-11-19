package com.example.backend.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;

import com.example.backend.dto.CreateBlogDTO;
import com.example.backend.model.Blog;
import com.example.backend.responses.UserResponse;
import com.example.backend.service.BlogService;


@RequestMapping("/blogs")
@RestController
@SecurityRequirement(name = "bearerAuth") // have to add it if we want to lock down the endpoints
//otherwise it will show the 401 error
public class BlogController {

    private final BlogService blogService;

    public BlogController(BlogService blogService){
        this.blogService = blogService;
    }

    @PostMapping("/")
    public ResponseEntity<Blog> createBlog(@RequestBody CreateBlogDTO createBlogDto){
        
        Blog createdBlog = blogService.createBlog(createBlogDto);

        return ResponseEntity.ok(createdBlog);
    }

    @GetMapping("/")
    public ResponseEntity<List<Blog>> allUsers() {
        List<Blog> blogs = blogService.allBlogs();

        return ResponseEntity.ok(blogs);
    }

}

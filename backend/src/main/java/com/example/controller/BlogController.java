package com.example.controller;

import java.time.Instant;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.ApiResponse;
import com.example.Blog;
import com.example.BlogRepository;

@RestController
@RequestMapping("/api/blogs")
public class BlogController {

    private final BlogRepository blogRepository;

    public BlogController(BlogRepository blogRepository) {
        this.blogRepository = blogRepository;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Blog>> createBlog(@RequestBody BlogRequest request) {
        Instant now = Instant.now();
        Blog blog = new Blog(0L, request.title(), request.content(), request.author(), now, now);
        Blog savedBlog = blogRepository.save(blog);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Blog created successfully", savedBlog, Map.of("status", HttpStatus.CREATED.value())));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Blog>>> getBlogs() {
        List<Blog> blogs = blogRepository.findAll();
        return ResponseEntity.ok(ApiResponse.success("Blogs fetched successfully", blogs, Map.of("count", blogs.size())));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Blog>> getBlog(@PathVariable long id) {
        Blog blog = blogRepository.findById(id).orElse(null);
        if (blog == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(ApiResponse.<Blog>error("Blog not found", Map.of("id", id, "status", HttpStatus.NOT_FOUND.value())));
        }

        return ResponseEntity.ok(ApiResponse.success("Blog fetched successfully", blog, Map.of("id", id)));
    }

    @PatchMapping("/{id}")
    public ResponseEntity<ApiResponse<Blog>> updateBlog(@PathVariable long id, @RequestBody BlogRequest request){
        Blog existingBlog  = blogRepository.findById(id).orElse(null);

        if(existingBlog == null){
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ApiResponse.error("Blog Not Found", Map.of("id", id, "status", 404)));
        }

        Blog updatedBlog = new Blog(
                existingBlog.id(),
                request.title() != null ? request.title() : existingBlog.title(),
                request.content() != null ? request.content() : existingBlog.content(),
                request.author() != null ? request.author() : existingBlog.author(),
                existingBlog.createdAt(),
                Instant.now()
        );

        blogRepository.update(updatedBlog);

        return ResponseEntity.ok(
                ApiResponse.success("Blog updated successfully", updatedBlog, Map.of("id", id))
        );

    }


    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteBlog(@PathVariable long id) {
        boolean deleted = blogRepository.deleteById(id);
        if (!deleted) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(ApiResponse.error("Blog not found", Map.of("id", id, "status", HttpStatus.NOT_FOUND.value())));
        }

        return ResponseEntity.ok(ApiResponse.success("Blog deleted successfully", null, Map.of("id", id)));
    }

    public record BlogRequest(String title, String content, String author) {
    }
}
package com.example.backend.service;

import lombok.RequiredArgsConstructor;
import com.example.backend.dto.CreateBlogDTO;
import com.example.backend.model.Blog;
import com.example.backend.model.User;
import com.example.backend.repository.BlogRepository;
import com.example.backend.utility.SlugUtil;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor // here Required args constructor automatically configures the BlogService constructor
public class BlogService {
    private final BlogRepository blogRepository;
    
    @Transactional
    public Blog createBlog(CreateBlogDTO req){
        String slug = generateUniqueSlug(req.getTitle());
        Blog blog = new Blog(req.getTitle(), req.getDescription(), slug, req.getCoverImageUrl());

        return blogRepository.save(blog);
    }

    public List<Blog> allBlogs(){
        List<Blog> blogs = new ArrayList<>();
        blogRepository.findAll().forEach(blogs::add);
        return blogs;
    }




    private String generateUniqueSlug(String source){
        String base = SlugUtil.slugify(source);
        if(base.isEmpty()){
            base = "post-" + UUID.randomUUID().toString().substring(0,8);
        }
        String slug = base;
        int counter = 2;
        while(blogRepository.existsBySlug(slug)){
            slug = base + "-" + counter++;
        }
        return slug;
    }
}

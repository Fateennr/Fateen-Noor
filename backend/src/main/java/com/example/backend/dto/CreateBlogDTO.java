package com.example.backend.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateBlogDTO {
    private String title;
    private String slug;
    private String description;
    private String coverImageUrl;
}

package com.example;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import javax.sql.DataSource;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

@Repository
public class BlogRepository {

    private final JdbcTemplate jdbcTemplate;

    public BlogRepository(DataSource dataSource) {
        this.jdbcTemplate = new JdbcTemplate(dataSource);
        initSchema();
    }

    private void initSchema() {
        jdbcTemplate.execute("""
                CREATE TABLE IF NOT EXISTS blogs (
                    id BIGINT NOT NULL AUTO_INCREMENT,
                    title VARCHAR(255) NOT NULL,
                    content TEXT NOT NULL,
                    author VARCHAR(255) NOT NULL,
                    created_at TIMESTAMP NOT NULL,
                    updated_at TIMESTAMP NOT NULL,
                    PRIMARY KEY (id)
                )
                """);
    }

    public Blog save(Blog blog) {
        String sql = "INSERT INTO blogs (title, content, author, created_at, updated_at) VALUES (?, ?, ?, ?, ?)";
        KeyHolder keyHolder = new GeneratedKeyHolder();
        jdbcTemplate.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setString(1, blog.title());
            ps.setString(2, blog.content());
            ps.setString(3, blog.author());
            ps.setTimestamp(4, java.sql.Timestamp.from(blog.createdAt()));
            ps.setTimestamp(5, java.sql.Timestamp.from(blog.updatedAt()));
            return ps;
        }, keyHolder);

        Long generatedId = keyHolder.getKey() != null ? keyHolder.getKey().longValue() : blog.id();
        return new Blog(generatedId, blog.title(), blog.content(), blog.author(), blog.createdAt(), blog.updatedAt());
    }

    public List<Blog> findAll() {
        String sql = "SELECT id, title, content, author, created_at, updated_at FROM blogs ORDER BY created_at DESC";
        return jdbcTemplate.query(sql, this::mapRow);
    }

    public Optional<Blog> findById(long id) {
        String sql = "SELECT id, title, content, author, created_at, updated_at FROM blogs WHERE id = ?";
        return jdbcTemplate.query(sql, this::mapRow, id).stream().findFirst();
    }

    public boolean update(Blog blog) {
        String sql = "UPDATE blogs SET title = ?, content = ?, author = ?, updated_at = ? WHERE id = ?";
        int rowsUpdated = jdbcTemplate.update(sql,
                blog.title(),
                blog.content(),
                blog.author(),
                java.sql.Timestamp.from(blog.updatedAt()),
                blog.id());
        return rowsUpdated > 0;
    }

    public boolean deleteById(long id) {
        String sql = "DELETE FROM blogs WHERE id = ?";
        return jdbcTemplate.update(sql, id) > 0;
    }

    private Blog mapRow(ResultSet rs, int rowNum) throws SQLException {
        return new Blog(
                rs.getLong("id"),
                rs.getString("title"),
                rs.getString("content"),
                rs.getString("author"),
                rs.getTimestamp("created_at").toInstant(),
                rs.getTimestamp("updated_at").toInstant());
    }
}

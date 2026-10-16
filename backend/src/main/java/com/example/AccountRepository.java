package com.example;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.Optional;

import javax.sql.DataSource;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Repository;

import com.example.security.AccountPrincipal;

@Repository
public class AccountRepository implements UserDetailsService {

    private final JdbcTemplate jdbcTemplate;

    public AccountRepository(DataSource dataSource) {
        this.jdbcTemplate = new JdbcTemplate(dataSource);
        initSchema();
    }

    private void initSchema() {
        jdbcTemplate.execute("""
                CREATE TABLE IF NOT EXISTS accounts (
                    id BIGINT NOT NULL AUTO_INCREMENT,
                    username VARCHAR(50) NOT NULL,
                    password_hash VARCHAR(255) NOT NULL,
                    role VARCHAR(16) NOT NULL DEFAULT 'USER',
                    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                    PRIMARY KEY (id),
                    UNIQUE KEY uk_accounts_username (username),
                    CONSTRAINT chk_accounts_role CHECK (role IN ('ADMIN', 'USER'))
                )
                """);
    }

    public Account create(String username, String passwordHash, Role role) {
        jdbcTemplate.update(
                "INSERT INTO accounts (username, password_hash, role) VALUES (?, ?, ?)",
                username,
                passwordHash,
                role.name());
        return findByUsername(username)
                .orElseThrow(() -> new IllegalStateException("New account could not be loaded"));
    }

    public Optional<Account> findByUsername(String username) {
        return jdbcTemplate.query(
                        "SELECT id, username, password_hash, role FROM accounts WHERE username = ?",
                        this::mapRow,
                        username)
                .stream()
                .findFirst();
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Account account = findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("Account not found"));
        return new AccountPrincipal(account);
    }

    private Account mapRow(ResultSet rs, int rowNum) throws SQLException {
        return new Account(
                rs.getLong("id"),
                rs.getString("username"),
                rs.getString("password_hash"),
                Role.valueOf(rs.getString("role")));
    }
}

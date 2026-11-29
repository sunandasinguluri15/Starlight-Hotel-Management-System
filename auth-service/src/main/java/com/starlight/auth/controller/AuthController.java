
package com.starlight.auth.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.starlight.auth.entity.AuthUser;
import com.starlight.auth.service.AuthService;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @GetMapping("/")
    public String home() {
        return "Starlight Auth Service is running!";
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(
            @RequestBody Map<String, String> request) {

        try {
            String email = request.get("email");
            String password = request.get("password");

            if (email == null || email.isBlank()
                    || password == null || password.length() < 6) {

                return ResponseEntity.badRequest().body(Map.of(
                    "message",
                    "Enter a valid email and password of at least 6 characters"
                ));
            }

            AuthUser user = authService.register(email, password);

            return ResponseEntity.ok(Map.of(
                "message", "Registration successful",
                "id", user.getId(),
                "email", user.getEmail(),
                "role", user.getRole()
            ));

        } catch (RuntimeException e) {

            return ResponseEntity.badRequest().body(Map.of(
                "message", e.getMessage()
            ));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(
            @RequestBody Map<String, String> request) {

        try {
            String email = request.get("email");
            String password = request.get("password");

            if (email == null || password == null) {
                return ResponseEntity.badRequest().body(Map.of(
                    "message", "Email and password are required"
                ));
            }

            Map<String, Object> loginResponse =
                    authService.login(email, password);

            return ResponseEntity.ok(loginResponse);

        } catch (RuntimeException e) {

            return ResponseEntity.status(401).body(Map.of(
                "message", e.getMessage()
            ));
        }
    }
}

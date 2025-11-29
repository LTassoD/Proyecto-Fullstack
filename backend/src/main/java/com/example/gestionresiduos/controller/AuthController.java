package com.example.gestionresiduos.controller;

import com.example.gestionresiduos.dto.AuthResponse;
import com.example.gestionresiduos.dto.UserView;
import com.example.gestionresiduos.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

record LoginRequest(@Email @NotBlank String email, @NotBlank String password) { }
record RegisterRequest(@NotBlank String name, @Email @NotBlank String email, @NotBlank String password, Boolean admin, String role) { }

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
@Tag(name = "Autenticación")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    @Operation(summary = "Autentica y devuelve JWT + usuario")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request.email(), request.password()));
    }

    @PostMapping("/register")
    @Operation(summary = "Registra usuario y devuelve JWT + usuario")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        return ResponseEntity.ok(authService.register(
                request.name(),
                request.email(),
                request.password(),
                request.admin(),
                request.role()
        ));
    }

    @GetMapping("/me")
    @Operation(summary = "Obtiene el usuario autenticado")
    public ResponseEntity<UserView> me(Authentication authentication) {
        return ResponseEntity.ok(authService.currentUser(authentication.getName()));
    }
}

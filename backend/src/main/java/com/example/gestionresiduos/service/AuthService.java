package com.example.gestionresiduos.service;

import com.example.gestionresiduos.model.Role;
import com.example.gestionresiduos.model.User;
import com.example.gestionresiduos.repository.UserRepository;
import com.example.gestionresiduos.security.JwtUtil;
import java.util.Optional;
import java.util.Set;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    public AuthResponse login(String email, String password) {
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Credenciales inválidas");
        }
        String token = jwtUtil.generateToken(user.getEmail(), user.getRoles());
        return new AuthResponse(token, user);
    }

    public AuthResponse register(String name, String email, String password, boolean admin) {
        Optional<User> existing = userRepository.findByEmail(email);
        if (existing.isPresent()) throw new RuntimeException("Email ya registrado");
        User user = new User();
        user.setName(name);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));
        user.setRoles(admin ? Set.of(Role.ADMIN, Role.USER) : Set.of(Role.USER));
        userRepository.save(user);
        String token = jwtUtil.generateToken(user.getEmail(), user.getRoles());
        return new AuthResponse(token, user);
    }

    public record AuthResponse(String token, User user) { }
}

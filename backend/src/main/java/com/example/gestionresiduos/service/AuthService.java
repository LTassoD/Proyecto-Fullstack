package com.example.gestionresiduos.service;

import com.example.gestionresiduos.dto.AuthResponse;
import com.example.gestionresiduos.dto.UserView;
import com.example.gestionresiduos.exception.ResourceNotFoundException;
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
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));
        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new IllegalArgumentException("Credenciales inválidas");
        }
        String token = jwtUtil.generateToken(user.getEmail(), user.getRoles());
        return new AuthResponse(token, toView(user));
    }

    public AuthResponse register(String name, String email, String password, Boolean adminFlag, String roleName) {
        Optional<User> existing = userRepository.findByEmail(email);
        if (existing.isPresent()) throw new IllegalArgumentException("Email ya registrado");
        boolean isAdmin = Boolean.TRUE.equals(adminFlag);
        User user = new User();
        user.setName(name);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));
        user.setRoles(resolveRoles(isAdmin, roleName));
        userRepository.save(user);
        String token = jwtUtil.generateToken(user.getEmail(), user.getRoles());
        return new AuthResponse(token, toView(user));
    }

    public UserView currentUser(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));
        return toView(user);
    }

    private Set<Role> resolveRoles(boolean isAdmin, String roleName) {
        if (isAdmin) {
            return Set.of(Role.ADMIN, Role.EJECUTIVO, Role.COORDINADOR, Role.USER);
        }
        Role parsed = parseRole(roleName);
        if (parsed == Role.COORDINADOR) return Set.of(Role.COORDINADOR, Role.USER);
        if (parsed == Role.EJECUTIVO) return Set.of(Role.EJECUTIVO, Role.USER);
        return Set.of(Role.USER);
    }

    private Role parseRole(String roleName) {
        if (roleName == null || roleName.isBlank()) return null;
        try {
            return Role.valueOf(roleName.trim().toUpperCase());
        } catch (IllegalArgumentException e) {
            return null;
        }
    }

    private UserView toView(User user) {
        return new UserView(user.getId(), user.getName(), user.getEmail(), user.getRoles());
    }
}

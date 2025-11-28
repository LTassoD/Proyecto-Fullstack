package com.example.gestionresiduos.service;

import com.example.gestionresiduos.exception.ResourceNotFoundException;
import com.example.gestionresiduos.model.Role;
import com.example.gestionresiduos.model.User;
import com.example.gestionresiduos.repository.UserRepository;
import java.util.List;
import java.util.Set;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public List<User> list() {
        return userRepository.findAll();
    }

    public User findById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));
    }

    public User create(User payload) {
        if (userRepository.existsByEmail(payload.getEmail())) {
            throw new IllegalArgumentException("El email ya está registrado");
        }
        payload.setId(null);
        payload.setPassword(passwordEncoder.encode(payload.getPassword()));
        if (payload.getRoles() == null || payload.getRoles().isEmpty()) {
            payload.setRoles(Set.of(Role.USER));
        }
        return userRepository.save(payload);
    }

    public User update(Long id, User payload) {
        User current = findById(id);
        current.setName(payload.getName());
        if (!current.getEmail().equalsIgnoreCase(payload.getEmail()) && userRepository.existsByEmail(payload.getEmail())) {
            throw new IllegalArgumentException("El email ya está registrado");
        }
        current.setEmail(payload.getEmail());
        if (payload.getPassword() != null && !payload.getPassword().isBlank()) {
            current.setPassword(passwordEncoder.encode(payload.getPassword()));
        }
        if (payload.getRoles() != null && !payload.getRoles().isEmpty()) {
            current.setRoles(payload.getRoles());
        }
        return userRepository.save(current);
    }

    public void delete(Long id) {
        if (!userRepository.existsById(id)) {
            throw new ResourceNotFoundException("Usuario no encontrado");
        }
        userRepository.deleteById(id);
    }
}

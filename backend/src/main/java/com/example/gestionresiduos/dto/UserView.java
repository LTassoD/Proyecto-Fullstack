package com.example.gestionresiduos.dto;

import com.example.gestionresiduos.model.Role;
import java.util.Set;

public record UserView(Long id, String name, String email, Set<Role> roles) {
    public boolean isAdmin() {
        return roles != null && roles.contains(Role.ADMIN);
    }
}

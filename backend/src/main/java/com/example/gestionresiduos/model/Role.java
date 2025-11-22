package com.example.gestionresiduos.model;

public enum Role {
    ADMIN,       // Superadministrador
    EJECUTIVO,   // Crea órdenes y revisa rutas
    COORDINADOR, // Asigna rutas, camiones, choferes y revisa estado
    USER
}

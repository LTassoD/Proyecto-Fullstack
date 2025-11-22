package com.example.gestionresiduos.model

// Datos básicos de un camión/vehículo asignable a rutas
data class Vehiculo(
    val id: String,
    val patente: String,
    val modelo: String,
    val capacidad: String,
    val choferId: String? = null
)

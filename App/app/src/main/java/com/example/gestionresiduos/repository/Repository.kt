package com.example.gestionresiduos.repository

import com.example.gestionresiduos.model.*

interface Repository {
    suspend fun login(rut: String, password: String): Usuario
    suspend fun rutasParaChofer(choferId: String): List<Ruta>
    suspend fun rutaPorId(rutaId: String): Ruta
    suspend fun obtenerOrden(rutaId: String, puntoId: String): OrdenServicio
    suspend fun ordenesDeRuta(rutaId: String): List<OrdenServicio>
    suspend fun iniciarOrden(puntoId: String)
    suspend fun finalizarOrden(puntoId: String, observacion: String?)
    suspend fun listarClientes(): List<Cliente>
    suspend fun rutasAdmin(): List<Ruta>
    suspend fun crearConductor(nombre: String, rut: String): Usuario
    suspend fun crearVehiculo(patente: String, modelo: String, capacidad: String, choferId: String?): Vehiculo
}

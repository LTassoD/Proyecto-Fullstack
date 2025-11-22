package com.example.gestionresiduos.repository

import com.example.gestionresiduos.model.*
import java.time.LocalDate

/**
 * Implementación simple en memoria para probar la app sin depender del backend real.
 * Útil en modo debug/QA y para tests de lógica de presentación.
 */
class InMemoryRepository : Repository {

    private data class StoredUser(val usuario: Usuario, val password: String)

    private val usuarios = mapOf(
        "1111-1" to StoredUser(Usuario("1", "Ana Admin", "1111-1", Rol.ADMIN), "admin123"),
        "2222-2" to StoredUser(Usuario("2", "Carlos Chofer", "2222-2", Rol.CHOFER), "chofer123")
    )

    private val clientes = mutableListOf(
        Cliente("CLI-1", "EcoPlast Ltda.", "Av. Siempre Viva 123"),
        Cliente("CLI-2", "Recicla Sur", "Calle Verde 456")
    )

    private val vehiculos = mutableListOf(
        Vehiculo("VH-1", patente = "AA-BB-11", modelo = "Volvo FE", capacidad = "12m3", choferId = "2")
    )

    private val puntos = listOf(
        PuntoRecoleccion("P-1", "CLI-1", "Bodega 1", "Cartón", "240L", null),
        PuntoRecoleccion("P-2", "CLI-2", "Planta Sur", "Vidrio", "120L", "Horario AM")
    )

    private val rutas = mutableListOf(
        Ruta(
            id = "R-1",
            fecha = LocalDate.now(),
            choferId = "2",
            puntos = puntos,
            vehiculo = vehiculos.firstOrNull()
        )
    )

    private val ordenes = mutableListOf(
        OrdenServicio(
            "OS-1",
            "R-1",
            "P-1",
            EstadoOS.PENDIENTE,
            observacion = null,
            clienteNombre = "EcoPlast Ltda.",
            direccion = "Bodega 1",
            tipoResiduo = "Cartón",
            destinoResiduo = "Planta Norte"
        ),
        OrdenServicio(
            "OS-2",
            "R-1",
            "P-2",
            EstadoOS.PENDIENTE,
            observacion = null,
            clienteNombre = "Recicla Sur",
            direccion = "Planta Sur",
            tipoResiduo = "Vidrio",
            destinoResiduo = "Planta Sur"
        )
    )

    override suspend fun login(rut: String, password: String): Usuario {
        val stored = usuarios[rut] ?: throw IllegalArgumentException("Usuario no encontrado en repositorio de prueba")
        if (stored.password != password) throw IllegalArgumentException("Credenciales inválidas para repositorio en memoria")
        return stored.usuario
    }

    override suspend fun rutasParaChofer(choferId: String): List<Ruta> =
        rutas.filter { it.choferId == choferId }.map { ruta ->
            val ordenesRuta = ordenesDeRuta(ruta.id)
            val completadas = ordenesRuta.count { it.estado == EstadoOS.COMPLETADA }
            val cumplimiento = if (ordenesRuta.isEmpty()) 0 else (completadas * 100 / ordenesRuta.size)
            ruta.copy(cumplimiento = cumplimiento)
        }

    override suspend fun rutaPorId(rutaId: String): Ruta =
        rutas.firstOrNull { it.id == rutaId }
            ?: throw NoSuchElementException("Ruta $rutaId no existe en memoria")

    override suspend fun obtenerOrden(rutaId: String, puntoId: String): OrdenServicio =
        ordenes.firstOrNull { it.rutaId == rutaId && it.puntoId == puntoId }
            ?: throw NoSuchElementException("Orden para ruta $rutaId y punto $puntoId no existe en memoria")

    override suspend fun ordenesDeRuta(rutaId: String): List<OrdenServicio> =
        ordenes.filter { it.rutaId == rutaId }

    override suspend fun iniciarOrden(puntoId: String) {
        updateOrden(puntoId) { current ->
            current.copy(estado = EstadoOS.EN_PROCESO)
        }
    }

    override suspend fun finalizarOrden(puntoId: String, observacion: String?) {
        updateOrden(puntoId) { current ->
            current.copy(estado = EstadoOS.COMPLETADA, observacion = observacion)
        }
    }

    override suspend fun listarClientes(): List<Cliente> = clientes.toList()

    override suspend fun rutasAdmin(): List<Ruta> =
        rutas.map { ruta ->
            val ordenesRuta = ordenesDeRuta(ruta.id)
            val completadas = ordenesRuta.count { it.estado == EstadoOS.COMPLETADA }
            val cumplimiento = if (ordenesRuta.isEmpty()) 0 else (completadas * 100 / ordenesRuta.size)
            ruta.copy(cumplimiento = cumplimiento)
        }

    override suspend fun crearConductor(nombre: String, rut: String): Usuario {
        val nuevo = Usuario(id = "CHO-${usuarios.size + 1}", nombre = nombre, rut = rut, rol = Rol.CHOFER)
        // Nota: en memoria no persistimos, solo retornamos como si se hubiera creado
        return nuevo
    }

    override suspend fun crearVehiculo(
        patente: String,
        modelo: String,
        capacidad: String,
        choferId: String?
    ): Vehiculo {
        val nuevo = Vehiculo(id = "VH-${vehiculos.size + 1}", patente = patente, modelo = modelo, capacidad = capacidad, choferId = choferId)
        vehiculos.add(nuevo)
        return nuevo
    }

    private fun updateOrden(puntoId: String, mapper: (OrdenServicio) -> OrdenServicio) {
        val index = ordenes.indexOfFirst { it.puntoId == puntoId }
        if (index == -1) throw NoSuchElementException("Orden para punto $puntoId no existe en memoria")
        ordenes[index] = mapper(ordenes[index])
    }
}

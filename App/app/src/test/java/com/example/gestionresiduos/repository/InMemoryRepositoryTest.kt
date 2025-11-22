package com.example.gestionresiduos.repository

import com.example.gestionresiduos.model.EstadoOS
import kotlinx.coroutines.runBlocking
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class InMemoryRepositoryTest {

    // Usa el repositorio en memoria para validar lógica sin tocar red/backend.
    private val repo = InMemoryRepository()

    @Test
    fun loginReturnsKnownUser() = runBlocking {
        val usuario = repo.login("2222-2", "chofer123")
        assertEquals("2222-2", usuario.rut)
    }

    @Test
    fun iniciarYFinalizarOrdenActualizaEstado() = runBlocking {
        val ordenInicial = repo.obtenerOrden("R-1", "P-1")
        assertEquals(EstadoOS.PENDIENTE, ordenInicial.estado)

        repo.iniciarOrden("P-1")
        val enProceso = repo.obtenerOrden("R-1", "P-1")
        assertEquals(EstadoOS.EN_PROCESO, enProceso.estado)

        repo.finalizarOrden("P-1", "Todo OK")
        val finalizada = repo.obtenerOrden("R-1", "P-1")
        assertEquals(EstadoOS.COMPLETADA, finalizada.estado)
        assertEquals("Todo OK", finalizada.observacion)
    }
}

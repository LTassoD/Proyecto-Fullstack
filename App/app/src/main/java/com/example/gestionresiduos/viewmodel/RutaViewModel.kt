package com.example.gestionresiduos.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.example.gestionresiduos.model.EstadoOS
import com.example.gestionresiduos.model.OrdenServicio
import com.example.gestionresiduos.model.Ruta
import com.example.gestionresiduos.repository.Repository
import com.example.gestionresiduos.repository.RepositoryProvider
import com.example.gestionresiduos.ui.components.UiState
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

class RutaViewModel : ViewModel() {
    private val repo: Repository = RepositoryProvider.repository

    private val _rutas = MutableStateFlow<UiState<List<Ruta>>>(UiState.Loading)
    val rutas = _rutas.asStateFlow()

    private val _ordenes = MutableStateFlow<UiState<List<OrdenServicio>>>(UiState.Loading)
    val ordenes = _ordenes.asStateFlow()

    fun cargarRutas(choferId: String) {
        viewModelScope.launch {
            _rutas.value = UiState.Loading
            try {
                val data = repo.rutasParaChofer(choferId)
                _rutas.value = UiState.Success(data)
            } catch (e: Exception) {
                _rutas.value = UiState.Error(e.message ?: "Error cargando rutas")
            }
        }
    }

    fun cargarOrdenes(rutaId: String) {
        viewModelScope.launch {
            _ordenes.value = UiState.Loading
            try {
                val data = repo.ordenesDeRuta(rutaId)
                _ordenes.value = UiState.Success(data)
            } catch (e: Exception) {
                _ordenes.value = UiState.Error(e.message ?: "Error cargando órdenes")
            }
        }
    }

    fun iniciarOrden(puntoId: String) {
        viewModelScope.launch {
            try {
                repo.iniciarOrden(puntoId)
                refrescarOrden(puntoId, EstadoOS.EN_PROCESO)
            } catch (e: Exception) {
                // Mantener ordenes con error si ocurre; no interrumpir UI
                _ordenes.value = UiState.Error(e.message ?: "Error al iniciar orden")
            }
        }
    }

    fun finalizarOrden(puntoId: String, observacion: String?) {
        viewModelScope.launch {
            try {
                repo.finalizarOrden(puntoId, observacion)
                refrescarOrden(puntoId, EstadoOS.COMPLETADA, observacion)
            } catch (e: Exception) {
                _ordenes.value = UiState.Error(e.message ?: "Error al finalizar orden")
            }
        }
    }

    private suspend fun refrescarOrden(puntoId: String, estado: EstadoOS, observacion: String? = null) {
        val current = _ordenes.value
        if (current is UiState.Success) {
            val actualizadas = current.data.map {
                if (it.puntoId == puntoId) it.copy(estado = estado, observacion = observacion) else it
            }
            _ordenes.value = UiState.Success(actualizadas)
        }
    }
}

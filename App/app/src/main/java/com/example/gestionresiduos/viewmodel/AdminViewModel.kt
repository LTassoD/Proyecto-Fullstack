package com.example.gestionresiduos.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.example.gestionresiduos.model.Cliente
import com.example.gestionresiduos.model.Ruta
import com.example.gestionresiduos.model.Usuario
import com.example.gestionresiduos.model.Vehiculo
import com.example.gestionresiduos.repository.Repository
import com.example.gestionresiduos.repository.RepositoryProvider
import com.example.gestionresiduos.ui.components.UiState
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

class AdminViewModel : ViewModel() {
    // El repositorio real se resuelve en un solo punto (remoto o en memoria)
    private val repo: Repository = RepositoryProvider.repository

    private val _state = MutableStateFlow<UiState<List<Cliente>>>(UiState.Loading)
    val state = _state.asStateFlow()

    private val _rutas = MutableStateFlow<UiState<List<Ruta>>>(UiState.Loading)
    val rutas = _rutas.asStateFlow()

    private val _ultimoConductor = MutableStateFlow<Usuario?>(null)
    val ultimoConductor = _ultimoConductor.asStateFlow()

    private val _ultimoVehiculo = MutableStateFlow<Vehiculo?>(null)
    val ultimoVehiculo = _ultimoVehiculo.asStateFlow()

    fun cargarClientes() {
        viewModelScope.launch {
            _state.value = UiState.Loading
            try {
                val data = repo.listarClientes()
                _state.value = UiState.Success(data)
            } catch (e: Exception) {
                _state.value = UiState.Error(e.message ?: "Error desconocido")
            }
        }
    }

    fun cargarRutas() {
        viewModelScope.launch {
            _rutas.value = UiState.Loading
            try {
                val data = repo.rutasAdmin()
                _rutas.value = UiState.Success(data)
            } catch (e: Exception) {
                _rutas.value = UiState.Error(e.message ?: "Error cargando rutas")
            }
        }
    }

    fun crearConductor(nombre: String, rut: String) {
        viewModelScope.launch {
            try {
                _ultimoConductor.value = repo.crearConductor(nombre, rut)
            } catch (e: Exception) {
                // En un caso real se expondría un UiState; aquí guardamos null
                _ultimoConductor.value = null
            }
        }
    }

    fun crearVehiculo(patente: String, modelo: String, capacidad: String, choferId: String?) {
        viewModelScope.launch {
            try {
                _ultimoVehiculo.value = repo.crearVehiculo(patente, modelo, capacidad, choferId)
                // Refrescar rutas para reflejar asignaciones
                cargarRutas()
            } catch (e: Exception) {
                _ultimoVehiculo.value = null
            }
        }
    }
}

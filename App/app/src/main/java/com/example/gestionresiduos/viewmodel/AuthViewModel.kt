package com.example.gestionresiduos.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.example.gestionresiduos.model.Rol
import com.example.gestionresiduos.model.Usuario
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch

/**
 * ViewModel básico de autenticación para la maqueta.
 * Simula login y expone estado para la UI.
 */
class AuthViewModel : ViewModel() {

    private val _usuario = MutableStateFlow<Usuario?>(null)
    val usuario: StateFlow<Usuario?> = _usuario

    private val _loading = MutableStateFlow(false)
    val loading: StateFlow<Boolean> = _loading

    private val _error = MutableStateFlow<String?>(null)
    val error: StateFlow<String?> = _error

    fun login(rut: String, password: String) {
        viewModelScope.launch {
            _error.value = null
            if (rut.isBlank() || password.isBlank()) {
                _error.value = "Ingresa usuario y contraseña"
                return@launch
            }

            _loading.value = true
            // Simulación de llamada remota
            delay(400)

            // Demo: decide rol según prefijo
            val rol = if (rut.lowercase().startsWith("a")) Rol.ADMIN else Rol.CHOFER
            _usuario.value = Usuario(
                id = "demo-${rut.hashCode()}",
                nombre = "Usuario $rut",
                rut = rut,
                rol = rol
            )
            _loading.value = false
        }
    }

    fun logout() {
        _usuario.value = null
    }
}

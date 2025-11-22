package com.example.gestionresiduos.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.gestionresiduos.ui.components.UiState
import com.example.gestionresiduos.viewmodel.RutaViewModel

@Composable
fun RutaDetalleScreen(
    rutaId: String,
    onOpenOS: (String, String) -> Unit,
    vm: RutaViewModel = viewModel()
) {
    LaunchedEffect(rutaId) { vm.cargarOrdenes(rutaId) }
    val rutasState = vm.rutas.collectAsState().value
    val ordenesState = vm.ordenes.collectAsState().value

    Column(Modifier.fillMaxSize().padding(16.dp)) {
        Text("Ruta $rutaId", style = MaterialTheme.typography.headlineSmall)
        Spacer(Modifier.height(8.dp))

        if (rutasState is UiState.Success) {
            rutasState.data.firstOrNull { it.id == rutaId }?.vehiculo?.let { veh ->
                Text("Camión asignado: ${veh.patente} • ${veh.modelo} • Capacidad ${veh.capacidad}")
                Spacer(Modifier.height(8.dp))
            }
        }

        when (ordenesState) {
            UiState.Loading -> CircularProgressIndicator()
            is UiState.Error -> Text(ordenesState.message, color = MaterialTheme.colorScheme.error)
            is UiState.Success -> {
                LazyColumn(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    items(ordenesState.data) { os ->
                        Card(onClick = { onOpenOS(os.rutaId, os.puntoId) }) {
                            Column(Modifier.padding(12.dp)) {
                                Text(os.clienteNombre ?: "Cliente", style = MaterialTheme.typography.titleMedium)
                                Text(os.direccion ?: "Dirección no disponible")
                                Text("Residuo: ${os.tipoResiduo ?: "-"} • Destino: ${os.destinoResiduo ?: "-"}")
                                Text("Estado: ${os.estado}")
                            }
                        }
                    }
                }
            }
        }
    }
}

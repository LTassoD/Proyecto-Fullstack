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
fun ChoferHomeScreen(
    onOpenRuta: (String) -> Unit,
    choferId: String = "2",
    vm: RutaViewModel = viewModel()
) {
    LaunchedEffect(choferId) { vm.cargarRutas(choferId) }

    Column(Modifier.fillMaxSize().padding(16.dp)) {
        Text("Rutas del día", style = MaterialTheme.typography.headlineSmall)
        Spacer(Modifier.height(12.dp))

        when (val state = vm.rutas.collectAsState().value) {
            UiState.Loading -> CircularProgressIndicator()
            is UiState.Error -> Text(state.message, color = MaterialTheme.colorScheme.error)
            is UiState.Success -> {
                if (state.data.isEmpty()) {
                    Text("No tienes rutas asignadas hoy.")
                } else {
                    LazyColumn(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                        items(state.data) { ruta ->
                            Card(onClick = { onOpenRuta(ruta.id) }) {
                                Column(Modifier.padding(12.dp)) {
                                    Text("Ruta ${ruta.id} - ${ruta.fecha}", style = MaterialTheme.typography.titleMedium)
                                    if (ruta.vehiculo != null) {
                                        Text("Camión: ${ruta.vehiculo.patente} • ${ruta.vehiculo.modelo}")
                                    }
                                    Text("${ruta.puntos.size} órdenes", style = MaterialTheme.typography.bodyMedium)
                                    LinearProgressIndicator(
                                        progress = (ruta.cumplimiento / 100f).coerceIn(0f,1f),
                                        modifier = Modifier.fillMaxWidth().padding(top = 6.dp)
                                    )
                                    Text("Cumplimiento: ${ruta.cumplimiento}%", style = MaterialTheme.typography.bodySmall)
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}

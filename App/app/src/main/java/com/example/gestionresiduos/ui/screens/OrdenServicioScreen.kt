package com.example.gestionresiduos.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.gestionresiduos.ui.components.UiState
import com.example.gestionresiduos.viewmodel.RutaViewModel

@Composable
fun OrdenServicioScreen(
    rutaId: String,
    puntoId: String,
    vm: RutaViewModel = viewModel()
) {
    var obs by remember { mutableStateOf("") }

    val ordenesState = vm.ordenes.collectAsState().value
    LaunchedEffect(rutaId) { vm.cargarOrdenes(rutaId) }

    Column(Modifier.fillMaxSize().padding(16.dp)) {
        Text("Orden de Servicio", style = MaterialTheme.typography.headlineSmall)
        Text("Ruta: $rutaId • Punto: $puntoId")
        Spacer(Modifier.height(12.dp))

        when (ordenesState) {
            UiState.Loading -> CircularProgressIndicator()
            is UiState.Error -> Text(ordenesState.message, color = MaterialTheme.colorScheme.error)
            is UiState.Success -> {
                val os = ordenesState.data.firstOrNull { it.puntoId == puntoId }
                if (os != null) {
                    Text(os.clienteNombre ?: "Cliente desconocido", style = MaterialTheme.typography.titleMedium)
                    Text(os.direccion ?: "Dirección no disponible")
                    Text("Residuo: ${os.tipoResiduo ?: "-"}")
                    Text("Destino: ${os.destinoResiduo ?: "-"}")
                    Spacer(Modifier.height(12.dp))
                    Row {
                        Button(onClick = { vm.iniciarOrden(puntoId) }) { Text("Iniciar") }
                        Spacer(Modifier.width(8.dp))
                        Button(onClick = { vm.finalizarOrden(puntoId, obs) }) { Text("Finalizar") }
                    }
                    Spacer(Modifier.height(12.dp))
                    OutlinedTextField(
                        obs, { obs = it },
                        label = { Text("Observación") },
                        modifier = Modifier.fillMaxWidth()
                    )
                    if (os.observacion != null) {
                        Spacer(Modifier.height(8.dp))
                        Text("Última observación: ${os.observacion}")
                    }
                } else {
                    Text("No se encontró la orden solicitada")
                }
            }
        }
    }
}

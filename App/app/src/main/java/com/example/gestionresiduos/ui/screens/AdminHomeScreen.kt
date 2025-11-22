package com.example.gestionresiduos.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.gestionresiduos.ui.components.UiState
import com.example.gestionresiduos.viewmodel.AdminViewModel

@Composable
fun AdminHomeScreen(
    onOpenClientes: () -> Unit,
    vm: AdminViewModel = viewModel()
) {
    var nombreConductor by remember { mutableStateOf("") }
    var rutConductor by remember { mutableStateOf("") }
    var patente by remember { mutableStateOf("") }
    var modelo by remember { mutableStateOf("") }
    var capacidad by remember { mutableStateOf("") }
    var choferId by remember { mutableStateOf("") }

    LaunchedEffect(Unit) { vm.cargarRutas() }
    val rutasState = vm.rutas.collectAsState().value

    Column(Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(14.dp)) {
        Text("Panel Administrador", style = MaterialTheme.typography.headlineSmall)
        Button(onClick = onOpenClientes, modifier = Modifier.fillMaxWidth()) { Text("Clientes") }

        Text("Rutas y cumplimiento", style = MaterialTheme.typography.titleMedium)
        when (rutasState) {
            UiState.Loading -> CircularProgressIndicator()
            is UiState.Error -> Text(rutasState.message, color = MaterialTheme.colorScheme.error)
            is UiState.Success -> {
                LazyColumn(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    items(rutasState.data) { ruta ->
                        Card {
                            Column(Modifier.padding(12.dp)) {
                                Text("Ruta ${ruta.id} - ${ruta.fecha}")
                                Text("Chofer: ${ruta.choferId}")
                                ruta.vehiculo?.let { v -> Text("Camión: ${v.patente} • ${v.modelo}") }
                                LinearProgressIndicator(
                                    progress = (ruta.cumplimiento / 100f).coerceIn(0f,1f),
                                    modifier = Modifier.fillMaxWidth().padding(top = 6.dp)
                                )
                                Text("Cumplimiento: ${ruta.cumplimiento}%")
                            }
                        }
                    }
                }
            }
        }

        Divider()
        Text("Crear conductor", style = MaterialTheme.typography.titleMedium)
        OutlinedTextField(nombreConductor, { nombreConductor = it }, label = { Text("Nombre") })
        OutlinedTextField(rutConductor, { rutConductor = it }, label = { Text("RUT") })
        Button(
            onClick = { vm.crearConductor(nombreConductor, rutConductor) },
            modifier = Modifier.fillMaxWidth()
        ) { Text("Guardar conductor") }

        Divider()
        Text("Crear camión", style = MaterialTheme.typography.titleMedium)
        OutlinedTextField(patente, { patente = it }, label = { Text("Patente") })
        OutlinedTextField(modelo, { modelo = it }, label = { Text("Modelo") })
        OutlinedTextField(capacidad, { capacidad = it }, label = { Text("Capacidad") })
        OutlinedTextField(choferId, { choferId = it }, label = { Text("Chofer ID (opcional)") })
        Button(
            onClick = { vm.crearVehiculo(patente, modelo, capacidad, choferId.ifBlank { null }) },
            modifier = Modifier.fillMaxWidth()
        ) { Text("Guardar camión") }
    }
}

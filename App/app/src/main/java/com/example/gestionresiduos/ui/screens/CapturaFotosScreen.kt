package com.example.gestionresiduos.ui.screens

import androidx.compose.material3.Button
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable

@Composable
fun CapturaFotosScreen(
    rutaId: String,
    puntoId: String,
    onOk: () -> Unit
) {
    Text(text = "Captura para ruta $rutaId / punto $puntoId")
    Button(onClick = onOk) { Text("Listo") }
}

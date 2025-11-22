package com.example.gestionresiduos.ui.screens

import androidx.compose.material3.Button
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable

@Composable
fun PuntoDetalleScreen(
    rutaId: String,
    puntoId: String,
    onAbrirCaptura: () -> Unit
) {
    // Placeholder; muestra ids y permite abrir captura
    Text(text = "Punto $puntoId de ruta $rutaId")
    Button(onClick = onAbrirCaptura) {
        Text(text = "Abrir captura")
    }
}

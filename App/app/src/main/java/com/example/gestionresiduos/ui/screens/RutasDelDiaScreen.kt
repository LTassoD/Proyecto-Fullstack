package com.example.gestionresiduos.ui.screens

import androidx.compose.material3.Button
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable

@Composable
fun RutasDelDiaScreen(
    onOpenPunto: (rutaId: String, puntoId: String) -> Unit
) {
    // Placeholder UI; replace with real list later
    Button(onClick = { onOpenPunto("ruta-demo", "punto-demo") }) {
        Text(text = "Ir a Punto Detalle")
    }
}

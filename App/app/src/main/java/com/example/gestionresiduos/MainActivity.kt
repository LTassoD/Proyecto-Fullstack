package com.example.gestionresiduos

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import com.example.gestionresiduos.ui.nav.AppNavHost
import com.example.gestionresiduos.ui.theme.GestionResiduosTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        setContent {
            GestionResiduosTheme {
                AppNavHost()
            }
        }
    }
}

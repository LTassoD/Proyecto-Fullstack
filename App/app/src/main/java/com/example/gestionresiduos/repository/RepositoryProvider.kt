package com.example.gestionresiduos.repository

import com.example.gestionresiduos.BuildConfig

/**
 * Punto único para elegir la fuente de datos:
 * - USE_IN_MEMORY_REPO=true → repositorio en memoria para pruebas locales.
 * - USE_IN_MEMORY_REPO=false → repositorio remoto que llama al backend real.
 */
object RepositoryProvider {
    val repository: Repository by lazy {
        if (BuildConfig.USE_IN_MEMORY_REPO) InMemoryRepository() else RemoteRepository()
    }
}

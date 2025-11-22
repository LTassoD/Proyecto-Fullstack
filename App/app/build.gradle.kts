plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    // Requerido a partir de Kotlin 2.x para habilitar Compose
    id("org.jetbrains.kotlin.plugin.compose")
}

android {
    namespace = "com.example.gestionresiduos"   // <- tu package/namespace
    compileSdk = 36

    defaultConfig {
        applicationId = "com.example.gestionresiduos"
        minSdk = 26
        targetSdk = 35
        versionCode = 1
        versionName = "1.0"
        vectorDrawables { useSupportLibrary = true }

        compileOptions {
            sourceCompatibility = JavaVersion.VERSION_17
            targetCompatibility = JavaVersion.VERSION_17
            isCoreLibraryDesugaringEnabled = true
        }

    }

    buildTypes {
        debug {
            // URL Pública del Gateway en Railway (termina con '/')
            // Reemplaza con tu dominio real de Railway
            buildConfigField("String","BASE_URL","\"https://YOUR-GATEWAY.up.railway.app/\"")
            // Activa el repositorio en memoria para depurar sin backend real
            buildConfigField("Boolean","USE_IN_MEMORY_REPO","true")
        }
        release {
            isMinifyEnabled = true
            buildConfigField("String","BASE_URL","\"https://<ingresar-aqui-url>/\"")
            // En producción se usa siempre el repositorio remoto
            buildConfigField("Boolean","USE_IN_MEMORY_REPO","false")
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
        }
    }

    buildFeatures {
        compose = true
        // Necesario para generar BuildConfig y usar los campos custom (BASE_URL, USE_IN_MEMORY_REPO)
        buildConfig = true
    }
    // Versión explícita del compilador de Compose compatible con Kotlin 2.x
    composeOptions { kotlinCompilerExtensionVersion = "1.5.14" }
    kotlinOptions { jvmTarget = "17" }
    packaging { resources.excludes += "/META-INF/{AL2.0,LGPL2.1}" }
}

dependencies {
    // Compose BOM
    implementation(platform("androidx.compose:compose-bom:latest.release"))

    // UI base
    implementation("androidx.activity:activity-compose")
    implementation("androidx.compose.material3:material3")
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.ui:ui-tooling-preview")
    debugImplementation("androidx.compose.ui:ui-tooling")

    // Navigation
    implementation("androidx.navigation:navigation-compose")

    // Animaciones Compose + Nav animado (como UINavegacion/AnimacionesEstado)
    implementation("androidx.compose.animation:animation")
    implementation("com.google.accompanist:accompanist-navigation-animation:0.36.0")

    // ViewModel/Lifecycle
    implementation("androidx.lifecycle:lifecycle-viewmodel-compose")
    implementation("androidx.lifecycle:lifecycle-runtime-compose")

    // Adaptabilidad (opcional)
    implementation("androidx.window:window:1.3.0")

    // Red (Retrofit/Moshi/OkHttp) para consumir Railway
    implementation("com.squareup.retrofit2:retrofit:2.11.0")
    implementation("com.squareup.retrofit2:converter-moshi:2.11.0")
    implementation("com.squareup.okhttp3:okhttp:4.12.0")
    implementation("com.squareup.okhttp3:logging-interceptor:4.12.0")

    // Corrutinas
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.8.1")

    testImplementation("junit:junit:4.13.2")

    coreLibraryDesugaring("com.android.tools:desugar_jdk_libs:2.0.4")
}

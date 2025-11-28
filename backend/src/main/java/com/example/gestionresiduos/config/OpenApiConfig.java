package com.example.gestionresiduos.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Info;
import org.springframework.context.annotation.Configuration;

@Configuration
@OpenAPIDefinition(info = @Info(title = "API Gestión de Residuos", version = "1.0",
        description = "CRUD de productos, pedidos y autenticación JWT"))
public class OpenApiConfig { }

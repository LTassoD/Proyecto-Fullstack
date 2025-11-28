## IE3.1.2 – Backend, base de datos y lógica de negocio

En el backend se configuró H2 en memoria para desarrollo (`application-dev.properties`) y se permite cambiar a una base real vía `spring.datasource.*` en `application.properties`. Los modelos JPA `User`, `Producto` y `Pedido` (con estado `PedidoEstado`) representan las tablas y se almacenan mediante `JpaRepository`. La lógica de negocio se concentra en `ProductoService` y `PedidoService`, donde se validan campos obligatorios y se aplican reglas mínimas (nombres no vacíos, precios y totales positivos, estado por defecto CREADO). `AuthService` gestiona el ciclo de vida de usuarios: registro con encriptación BCrypt, asignación de roles y login generando JWT. El manejo de errores se centraliza en `GlobalExceptionHandler`, que devuelve respuestas 400/404/500 coherentes para mantener la integridad del dominio.

## IE3.2.3 – Servicios REST y Swagger

Los endpoints REST se exponen en controladores `ProductoController` y `PedidoController` bajo rutas limpias `/api/productos` y `/api/pedidos` con operaciones CRUD completas (GET lista, GET por id, POST, PUT, PATCH de estado y DELETE). `AuthController` publica `/api/auth/login`, `/register` y `/me` para autenticación. Cada operación está documentada con `@Operation`, y `OpenApiConfig` habilita la documentación en `/swagger-ui.html` (vía springdoc). Las respuestas usan `ResponseEntity` y las excepciones personalizadas se traducen en mensajes claros, garantizando que Swagger refleje comportamientos reales del API.

## IE3.2.4 – Integración backend–frontend

La integración se estandariza con el cliente Axios del frontend (`src/services/api.js`), configurado con `API_BASE_URL` y un interceptor de errores. Los servicios frontend consumen directamente los endpoints creados en Spring. En el backend, las rutas expuestas se mantienen en `/api/**` y devuelven formatos JSON simples (DTO `AuthResponse`/`UserView` sin contraseña), permitiendo que el frontend gestione sesión y CRUD sin mapeos ad-hoc. Esto asegura un flujo de datos consistente y acoplado solo por el contrato REST.

## IE3.3.4 – Autenticación JWT y roles

La seguridad se basa en JWT: `SecurityConfig` declara sesión stateless y autoriza solo `/api/auth/**` y Swagger como públicos; el resto requiere autenticación y roles específicos (productos solo ADMIN; pedidos ADMIN/EJECUTIVO/COORDINADOR). `JwtUtil` genera tokens con roles y expiración; `JwtFilter` valida firma/expiración y puebla el contexto de Spring Security con las autoridades cargadas por `UserDetailsServiceImpl`. `AuthService` encripta contraseñas con BCrypt y nunca expone hashes gracias a `UserView`. Se soporta `/api/auth/me` para recuperar el usuario autenticado a partir del token.

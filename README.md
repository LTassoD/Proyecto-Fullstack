## Arquitectura fullstack (React + Vite + Spring Boot)

Este proyecto se divide en dos aplicaciones independientes:

- `frontend/`: React + Vite + Bootstrap + Vitest/RTL.
- `backend/`: Spring Boot (REST) con JWT, roles y JPA.

### Frontend
- Estructura:
  - `src/components/`: componentes reutilizables (AuthProvider, ProtectedRoute, layout).
  - `src/pages/`: páginas principales (Login, Register, Home, Productos, Pedidos, Perfil).
  - `src/routes/`: configuración de React Router.
  - `src/services/`: cliente HTTP y servicios de API.
  - `src/styles/`: estilos globales y CSS modularizado.
  - `tests/`: pruebas con Vitest + React Testing Library.
- Comandos:
  - `npm install`
  - `npm run dev`
  - `npm run build`
  - `npm test`
- Configura la URL del backend en `src/services/api.js` (variable `API_BASE_URL`) o usando `import.meta.env.VITE_API_BASE_URL`.

### Backend
- Estructura de paquetes: `controller`, `service`, `repository`, `model`, `security`.
- Endpoints principales:
  - `POST /api/auth/register`, `POST /api/auth/login` → JWT.
  - CRUD: `GET/POST/PUT/DELETE /api/productos`, `.../pedidos`.
- Seguridad:
  - Filtro JWT valida y propaga usuario/roles al contexto de Spring Security.
  - Rutas públicas: `/api/auth/**`, `/swagger-ui/**`, `/v3/api-docs/**`.
  - Rutas protegidas: resto; rutas admin restringidas a rol `ADMIN`.
- Base de datos:
  - Configurada H2 en memoria por defecto (ver `backend/src/main/resources/application.properties`).
  - Cambia a PostgreSQL/MySQL ajustando `spring.datasource.*`.
- Documentación OpenAPI: disponible con Springdoc en `/swagger-ui.html`.
- Comandos (Gradle Wrapper):
  - `./gradlew bootRun`
  - `./gradlew test`

### Flujo de autenticación
1. Login (`/api/auth/login`) → devuelve JWT.
2. El frontend guarda el token en `localStorage` y lo envía en `Authorization: Bearer <token>`.
3. Rutas protegidas en React verifican autenticación/rol antes de renderizar.
4. En el backend, el filtro JWT valida token, carga usuario y roles desde base de datos y autoriza según configuración.

### Próximos pasos sugeridos
- Ajustar modelos y endpoints a tu dominio (rutas, clientes, materiales, vehículos, etc.).
- Conectar backend a la BD real que uses en producción.
- Añadir más pruebas de integración/end-to-end según necesidades.

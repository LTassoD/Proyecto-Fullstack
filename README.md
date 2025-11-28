## Arquitectura fullstack (React + Vite + Spring Boot)

Repositorio con dos apps independientes:
- `frontend/`: React + Vite, React Router, Atomic Design (atoms/molecules/organisms/templates/pages), AuthProvider con JWT y roles.
- `backend/`: Spring Boot REST con JWT, roles y JPA; Swagger/OpenAPI; perfiles `dev` (H2) y `prod` (PostgreSQL/Railway).

### Backend
- Paquetes: `controller`, `service`, `repository`, `model`, `security`, `config`.
- Endpoints: `/api/auth/login`, `/api/auth/register`, `/api/auth/me`; CRUD `/api/productos`, `/api/pedidos`, `/api/usuarios` (solo ADMIN).
- Seguridad: filtro JWT, rutas públicas `/api/auth/**`, `/swagger-ui/**`, `/v3/api-docs/**`; resto autenticado y roles en controladores.
- Bases de datos:
  - `dev`: H2 en memoria (ver `backend/src/main/resources/application-dev.properties`).
  - `prod` (Railway): usa `application-prod.properties`. Variables necesarias: `SPRING_PROFILES_ACTIVE=prod`, `SPRING_DATASOURCE_URL` (jdbc:postgresql://...), `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD`, `PORT` (lo inyecta Railway).
- Ejecutar:
  - `cd backend`
  - `./gradlew bootRun` (usa perfil `dev` por defecto) o `SPRING_PROFILES_ACTIVE=prod ./gradlew bootRun`.
  - Swagger UI: `/swagger-ui.html`.

### Frontend
- Estructura Atomic:
  - `src/components/atoms`: Button, TextInput, Title, etc.
  - `src/components/molecules`: LoginForm, etc.
  - `src/components/organisms`: Navbar, tablas/listas.
  - `src/components/templates`: AuthTemplate, DashboardTemplate.
  - `src/pages`: Login, dashboards y vistas de dominio.
  - `src/routes`: rutas protegidas y por rol.
  - `src/services`/`src/api`: cliente HTTP con Axios (`API_BASE_URL` via `VITE_API_BASE_URL`) e interceptores JWT.
- Auth: contexto (`AuthProvider`) persiste token/user en `localStorage`, ProtectedRoute y RoleRoute controlan acceso.
- Ejecutar:
  - `cd frontend`
  - `npm install`
  - `npm run dev` (Vite)
  - Configurar `.env` con `VITE_API_BASE_URL` apuntando al backend.

### Flujo de autenticación
1. Login (`/api/auth/login`) devuelve JWT + usuario + roles.
2. Frontend guarda token/user en `localStorage` y envía `Authorization: Bearer <token>` vía interceptor Axios.
3. Rutas protegidas/RoleRoute validan sesión y rol; el backend autoriza vía SecurityConfig y anotaciones `@PreAuthorize`.

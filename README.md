## Arquitectura fullstack (React + Vite + Spring Boot)

Repositorio con dos apps independientes:
- `frontend/`: React + Vite, React Router, Atomic Design (atoms/molecules/organisms/templates/pages), AuthProvider con JWT y roles.
- `backend/`: Spring Boot REST con JWT, roles y JPA; Swagger/OpenAPI; perfiles `dev` (MySQL local/Laragon) y `prod` (MySQL en Railway).

### Backend
- Paquetes: `controller`, `service`, `repository`, `model`, `security`, `config`.
- Endpoints: `/api/auth/login`, `/api/auth/register` (solo ADMIN/superadmin), `/api/auth/me`; CRUD `/api/productos`, `/api/pedidos`, `/api/usuarios` (solo ADMIN), `/api/clientes` (ADMIN/EJECUTIVO), `/api/ordenes` (ADMIN/EJECUTIVO/COORDINADOR), `/api/conductores` y `/api/camiones` (ADMIN/COORDINADOR), `/api/hojas-ruta` (ADMIN/COORDINADOR).
- Seguridad: filtro JWT, rutas públicas `/api/auth/login`, `/swagger-ui/**`, `/v3/api-docs/**`; resto autenticado y con roles. `/api/auth/register` protegido por rol ADMIN (superadmin).
- Bases de datos:
  - `dev`: MySQL/Laragon. Config en `backend/src/main/resources/application-dev.properties`:
    - `spring.datasource.url=jdbc:mysql://localhost:3306/appecologica?...`
    - `spring.datasource.username=root`
    - `spring.datasource.password=` (ajusta si usas otra clave/puerto)
  - `prod` (Railway): MySQL. Variables: `SPRING_PROFILES_ACTIVE=prod`, `DB_URL` (jdbc:mysql://...), `DB_USERNAME`, `DB_PASSWORD`, `PORT` (la inyecta Railway).
  - Clave JWT vía env `JWT_SECRET` (reemplaza la de demo).
- Ejecutar:
  - `cd backend`
  - `./gradlew bootRun` (perfil dev por defecto) o `SPRING_PROFILES_ACTIVE=prod ./gradlew bootRun`.
  - Swagger UI: `/swagger-ui/index.html` (tiene botón Authorize para pegar `Bearer <token>`).

### Frontend
- Estructura Atomic:
  - `src/components/atoms`: Button, TextInput, etc.
  - `src/components/molecules`: LoginForm, etc.
  - `src/components/organisms`: Navbar/TopNav, tablas/listas.
  - `src/components/templates`: AuthTemplate, DashboardTemplate.
  - `src/pages`: Login, Register (solo superadmin), dashboards y vistas de dominio.
  - `src/routes`: rutas protegidas y por rol.
  - `src/services/api.js`: cliente Axios (`VITE_API_BASE_URL`) con interceptor JWT.
- Auth: contexto (`AuthProvider`) persiste token/user en `localStorage`, ProtectedRoute y RoleRoute controlan acceso; TopNav muestra “Crear usuario” solo a superadmin.
- Ejecutar:
  - `cd frontend`
  - `npm install`
  - `npm run dev` (Vite). `.env` con `VITE_API_BASE_URL=http://localhost:8080/api`.
- Pruebas (Vitest): configurado en `vite.config.js` con jsdom y `src/setupTests.js`. Corre `npm test` o `npx vitest run`.

### Flujo de autenticación
1. Login (`/api/auth/login`) devuelve JWT + usuario + roles.
2. Frontend guarda token/user en `localStorage` y envía `Authorization: Bearer <token>` vía interceptor Axios.
3. Rutas protegidas/RoleRoute validan sesión y rol; el backend autoriza vía SecurityConfig y anotaciones `@PreAuthorize`.

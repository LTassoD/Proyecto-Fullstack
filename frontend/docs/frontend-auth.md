## IE3.3.5 – Gestión de sesiones en frontend

El contexto `AuthProvider` guarda `token`, `user` y `appRole` en `localStorage`, rehidratando el estado al recargar. `setAuthToken` configura el header Authorization en Axios, y un efecto inicial invoca `/api/auth/me` para validar el token almacenado. Las funciones `login` y `register` consumen el API, almacenan token/usuario y navegan a la app; `logout` limpia todo y redirige a `/login`. Este ciclo mantiene la sesión activa entre recargas de manera segura.

## IE3.3.6 – Restricciones de acceso en frontend

Las rutas usan guardas `ProtectedRoute`, `AdminRoute` y `RoleRoute` para redirigir a `/login` o al home si el rol no es suficiente. `TopNav` calcula el menú visible según `appRole`, mostrando opciones de administración solo a superadmin. En `ProductosPage` y `PedidosPage` se condicionan formularios y acciones (editar/borrar productos solo superadmin; eliminar o cambiar estado de pedidos solo coordinador/superadmin), alineando la interfaz con los permisos declarados en el backend.

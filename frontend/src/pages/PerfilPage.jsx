import { useAuth } from '../components/AuthProvider';

export default function PerfilPage() {
  const { user } = useAuth();
  return (
    <div className="page container">
      <h2>Mi perfil</h2>
      {user ? (
        <div className="card mt-3">
          <div className="card-body">
            <p className="mb-1">
              <strong>Nombre:</strong> {user.name}
            </p>
            <p className="mb-1">
              <strong>Email:</strong> {user.email}
            </p>
            <p className="mb-0">
              <strong>Rol:</strong> {user.role}
            </p>
          </div>
        </div>
      ) : (
        <p>No hay datos de usuario.</p>
      )}
    </div>
  );
}

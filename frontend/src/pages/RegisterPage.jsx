import { useState } from 'react';
import { useAuth } from '../components/AuthProvider';

export default function RegisterPage() {
  const { register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', appRole: 'ejecutivo' });
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await register(form);
    } catch (err) {
      setError(err.message || 'No se pudo registrar');
    }
  };

  return (
    <div className="page container">
      <h2>Registro</h2>
      <form className="mt-3" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input
            name="name"
            className="form-control"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input
            type="password"
            name="password"
            className="form-control"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Perfil</label>
          <select
            name="appRole"
            className="form-select"
            value={form.appRole}
            onChange={handleChange}
          >
            <option value="superadmin">Superadministrador</option>
            <option value="ejecutivo">Ejecutivo (crea órdenes y revisa rutas)</option>
            <option value="coordinador">Coordinador (asigna rutas, camiones, choferes)</option>
          </select>
          <div className="form-text">
            Superadministrador se mapea al rol ADMIN del backend; los otros perfiles son de operación.
          </div>
        </div>
        {error && <div className="alert alert-danger">{error}</div>}
        <button type="submit" className="btn btn-success w-100">
          Crear cuenta
        </button>
      </form>
    </div>
  );
}

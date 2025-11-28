import { useEffect, useState } from 'react';
import SurfaceCard from '../ui/atoms/SurfaceCard';
import StatCard from '../ui/molecules/StatCard';
import StatusPill from '../ui/atoms/StatusPill';
import AccentButton from '../ui/atoms/AccentButton';
import { createPedido, deletePedido, fetchPedidos, updatePedidoEstado } from '../services/api';
import { useAuth } from '../components/AuthProvider';

const estados = ['CREADO', 'EN_PROCESO', 'COMPLETADO', 'CANCELADO'];

export default function PedidosPage() {
  const { appRole } = useAuth();
  const [pedidos, setPedidos] = useState([]);
  const [form, setForm] = useState({ clienteNombre: '', total: '', fecha: '', estado: 'CREADO' });
  const [error, setError] = useState(null);

  const load = async () => {
    try {
      const data = await fetchPedidos();
      setPedidos(data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Error al cargar pedidos');
      setPedidos([]);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await createPedido({
        ...form,
        total: Number(form.total),
        fecha: form.fecha || null,
        estado: form.estado,
      });
      setForm({ clienteNombre: '', total: '', fecha: '', estado: 'CREADO' });
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEstado = async (id, estado) => {
    try {
      await updatePedidoEstado(id, estado);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deletePedido(id);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  const total = pedidos.reduce((acc, p) => acc + Number(p.total || 0), 0);

  return (
    <div className="page">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 style={{ margin: 0 }}>Pedidos</h2>
          <p className="text-muted mb-0">Vista protegida por rol</p>
        </div>
      </div>

      <div className="grid grid-2 mb-3">
        <StatCard title="Pedidos cargados" value={pedidos.length || 0} trendLabel="Últimos recibidos" />
        <StatCard title="Monto total" value={`$${total}`} trendLabel="Incluye estados mixtos" tone="warning" />
      </div>

      {appRole !== 'coordinador' && (
        <SurfaceCard>
          <h5 style={{ marginBottom: 12 }}>Registrar pedido</h5>
          {error && <div className="alert alert-danger">{error}</div>}
          <form className="row g-2" onSubmit={handleSubmit}>
            <div className="col-md-4">
              <input
                className="form-control"
                placeholder="Cliente"
                value={form.clienteNombre}
                onChange={(e) => setForm({ ...form, clienteNombre: e.target.value })}
                required
              />
            </div>
            <div className="col-md-3">
              <input
                className="form-control"
                type="number"
                step="0.01"
                placeholder="Total"
                value={form.total}
                onChange={(e) => setForm({ ...form, total: e.target.value })}
                required
              />
            </div>
            <div className="col-md-3">
              <input
                className="form-control"
                type="date"
                value={form.fecha}
                onChange={(e) => setForm({ ...form, fecha: e.target.value })}
              />
            </div>
            <div className="col-md-2">
              <select
                className="form-select"
                value={form.estado}
                onChange={(e) => setForm({ ...form, estado: e.target.value })}
              >
                {estados.map((estado) => (
                  <option key={estado} value={estado}>
                    {estado}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-12 d-flex justify-content-end">
              <AccentButton type="submit">Guardar</AccentButton>
            </div>
          </form>
        </SurfaceCard>
      )}

      <div className="mt-3" />
      <SurfaceCard>
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>ID</th>
                <th>Cliente</th>
                <th>Total</th>
                <th>Fecha</th>
                <th>Estado</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {pedidos.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.clienteNombre}</td>
                  <td>${p.total}</td>
                  <td>{p.fecha}</td>
                  <td>
                    <StatusPill
                      label={p.estado}
                      tone={
                        p.estado === 'COMPLETADO'
                          ? 'success'
                          : p.estado === 'EN_PROCESO'
                            ? 'info'
                            : p.estado === 'CANCELADO'
                              ? 'warning'
                              : 'neutral'
                      }
                    />
                  </td>
                  <td className="text-end">
                    <div className="d-flex justify-content-end gap-2">
                      {(appRole === 'coordinador' || appRole === 'superadmin') && (
                        <select
                          className="form-select form-select-sm"
                          style={{ width: 160 }}
                          value={p.estado}
                          onChange={(e) => handleEstado(p.id, e.target.value)}
                        >
                          {estados.map((estado) => (
                            <option key={estado} value={estado}>
                              {estado}
                            </option>
                          ))}
                        </select>
                      )}
                      {(appRole === 'coordinador' || appRole === 'superadmin') && (
                        <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(p.id)}>
                          Eliminar
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {pedidos.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center text-muted">
                    No hay pedidos aún.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </SurfaceCard>
    </div>
  );
}

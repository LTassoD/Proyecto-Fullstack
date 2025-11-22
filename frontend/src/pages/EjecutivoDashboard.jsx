import React, { useEffect, useState } from 'react';
import DashboardTemplate from '../ui/templates/DashboardTemplate';
import StatCard from '../ui/molecules/StatCard';
import SurfaceCard from '../ui/atoms/SurfaceCard';
import RouteCard from '../ui/molecules/RouteCard';
import AccentButton from '../ui/atoms/AccentButton';
import { createPedido, fetchPedidos } from '../services/api';

const routesMock = [
  { codigo: 'EJ-01', nombre: 'Las Condes · Vitacura', paradas: 7, distancia: 19, estado: 'EnRuta', chofer: 'Claudia M.', camion: 'Camión VC-110' },
  { codigo: 'EJ-04', nombre: 'Maipú · Cerrillos', paradas: 9, distancia: 24, estado: 'Pendiente', chofer: 'José P.', camion: 'Camión MP-442' },
];

export default function EjecutivoDashboard() {
  const [pedidos, setPedidos] = useState([]);
  const [form, setForm] = useState({ clienteNombre: '', total: '', fecha: '', estado: 'PENDIENTE' });
  const [loading, setLoading] = useState(false);

  const load = async () => {
    const data = await fetchPedidos();
    setPedidos(data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createPedido({
        ...form,
        total: Number(form.total || 0),
      });
      setForm({ clienteNombre: '', total: '', fecha: '', estado: 'PENDIENTE' });
      await load();
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardTemplate
      title="Panel Ejecutivo"
      subtitle="Creación de órdenes y monitoreo de rutas (basado en Login/OrdenServicio/RutasDelDia)"
      actions={<AccentButton onClick={() => load()} variant="soft">Refrescar</AccentButton>}
    >
      <div className="grid grid-2">
        <StatCard title="Órdenes activas" value={pedidos.length || 0} trendLabel="Tiempo real" />
        <StatCard title="Rutas asignadas" value={routesMock.length} trendLabel="2 en curso" tone="success" />
      </div>

      <div style={{ marginTop: 18 }} />
      <div className="grid grid-2">
        <SurfaceCard>
          <h5 style={{ marginBottom: 12 }}>Nueva orden</h5>
          <form className="grid" style={{ gap: 12 }} onSubmit={handleCreate}>
            <input
              className="form-control"
              placeholder="Cliente"
              value={form.clienteNombre}
              onChange={(e) => setForm({ ...form, clienteNombre: e.target.value })}
              required
            />
            <div style={{ display: 'flex', gap: 10 }}>
              <input
                className="form-control"
                type="number"
                placeholder="Total"
                value={form.total}
                onChange={(e) => setForm({ ...form, total: e.target.value })}
                required
              />
              <input
                className="form-control"
                type="date"
                value={form.fecha}
                onChange={(e) => setForm({ ...form, fecha: e.target.value })}
                required
              />
            </div>
            <select
              className="form-select"
              value={form.estado}
              onChange={(e) => setForm({ ...form, estado: e.target.value })}
            >
              <option value="PENDIENTE">Pendiente</option>
              <option value="EN_PROCESO">En proceso</option>
              <option value="COMPLETADO">Completado</option>
            </select>
            <div style={{ textAlign: 'right' }}>
              <AccentButton type="submit" disabled={loading}>
                {loading ? 'Guardando...' : 'Crear orden'}
              </AccentButton>
            </div>
          </form>
        </SurfaceCard>

        <SurfaceCard>
          <h5 style={{ marginBottom: 12 }}>Rutas del día</h5>
          <div className="grid" style={{ gap: 10 }}>
            {routesMock.map((r) => (
              <RouteCard key={r.codigo} route={r} />
            ))}
          </div>
        </SurfaceCard>
      </div>

      <div style={{ marginTop: 18 }} />
      <SurfaceCard>
        <h5>Órdenes recientes</h5>
        <div className="table-responsive mt-2">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>ID</th>
                <th>Cliente</th>
                <th>Total</th>
                <th>Fecha</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {pedidos.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.clienteNombre}</td>
                  <td>${p.total}</td>
                  <td>{p.fecha}</td>
                  <td>{p.estado}</td>
                </tr>
              ))}
              {pedidos.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center text-muted">
                    No hay órdenes aún.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </SurfaceCard>
    </DashboardTemplate>
  );
}

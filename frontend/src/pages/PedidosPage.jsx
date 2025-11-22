import { useEffect, useState } from 'react';
import SurfaceCard from '../ui/atoms/SurfaceCard';
import StatCard from '../ui/molecules/StatCard';
import StatusPill from '../ui/atoms/StatusPill';
import { fetchPedidos } from '../services/api';

export default function PedidosPage() {
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    fetchPedidos().then(setPedidos);
  }, []);

  const total = pedidos.reduce((acc, p) => acc + Number(p.total || 0), 0);

  return (
    <div className="page">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 style={{ margin: 0 }}>Pedidos</h2>
          <p className="text-muted mb-0">Vista de ejecutivo basada en OrdenServicio/HistorialRutas</p>
        </div>
      </div>

      <div className="grid grid-2 mb-3">
        <StatCard title="Pedidos cargados" value={pedidos.length || 0} trendLabel="Últimos recibidos" />
        <StatCard title="Monto total" value={`$${total}`} trendLabel="Incluye estados mixtos" tone="warning" />
      </div>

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
                            : 'warning'
                      }
                    />
                  </td>
                </tr>
              ))}
              {pedidos.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center text-muted">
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

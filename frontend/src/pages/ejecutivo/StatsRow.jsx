import { useMemo } from 'react';
import StatCard from '../../ui/molecules/StatCard';

export default function StatsRow({ ordenes, clientes }) {
  const pendientes = useMemo(() => ordenes.filter((o) => o.estado === 'CREADA').length, [ordenes]);
  return (
    <div className="grid grid-3">
      <StatCard title="Órdenes" value={ordenes.length || 0} trendLabel="Totales" />
      <StatCard title="Clientes" value={clientes.length || 0} trendLabel="Registrados" tone="info" />
      <StatCard title="Pendientes" value={pendientes} trendLabel="Por despachar" tone="warning" />
    </div>
  );
}

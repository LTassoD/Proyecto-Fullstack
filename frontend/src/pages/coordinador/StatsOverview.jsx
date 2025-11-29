import StatCard from '../../ui/molecules/StatCard';

export default function StatsOverview({ rutasActivas, conductores, ordenesPendientes }) {
  return (
    <div className="grid grid-3">
      <StatCard title="Hojas de ruta" value={rutasActivas} trendLabel="Total" />
      <StatCard title="Conductores" value={conductores} trendLabel="Registrados" tone="info" />
      <StatCard title="Órdenes en ruta" value={ordenesPendientes} trendLabel="Pendientes/En ruta" tone="warning" />
    </div>
  );
}

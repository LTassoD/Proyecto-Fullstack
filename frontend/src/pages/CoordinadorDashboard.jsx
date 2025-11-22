import React, { useMemo, useState } from 'react';
import DashboardTemplate from '../ui/templates/DashboardTemplate';
import StatCard from '../ui/molecules/StatCard';
import SurfaceCard from '../ui/atoms/SurfaceCard';
import RouteCard from '../ui/molecules/RouteCard';
import FleetCard from '../ui/molecules/FleetCard';
import AccentButton from '../ui/atoms/AccentButton';
import StatusPill from '../ui/atoms/StatusPill';

const initialPool = [
  { codigo: 'CR-09', nombre: 'La Cisterna · San Ramón', paradas: 6, distancia: 18, estado: 'Pendiente', chofer: '—', camion: 'Sin asignar' },
  { codigo: 'CR-14', nombre: 'Puente Alto · La Florida', paradas: 10, distancia: 28, estado: 'Pendiente', chofer: '—', camion: 'Sin asignar' },
];

const drivers = [
  { id: 'drv-1', nombre: 'Andrea Cifuentes', detalle: 'Disponible · Turno tarde' },
  { id: 'drv-2', nombre: 'Felipe Ramos', detalle: 'Disponible · Turno mañana' },
  { id: 'drv-3', nombre: 'Daniel Cortés', detalle: 'En ruta · RD-12' },
];

const trucks = [
  { id: 'trk-1', nombre: 'Camión 21 · XY-2231', tipo: 'Compactador', detalle: 'GPS activo · Último check OK' },
  { id: 'trk-2', nombre: 'Camión 15 · KL-9011', tipo: 'Tolva', detalle: 'Mantenimiento al día' },
  { id: 'trk-3', nombre: 'Camión 09 · FG-5521', tipo: 'Recolección', detalle: 'En ruta · RD-03' },
];

export default function CoordinadorDashboard() {
  const [pool, setPool] = useState(initialPool);
  const [selectedDriver, setSelectedDriver] = useState(drivers[0].id);
  const [selectedTruck, setSelectedTruck] = useState(trucks[0].id);

  const activeRoutes = useMemo(
    () => [
      { codigo: 'CD-04', nombre: 'Recoleta · Huechuraba', paradas: 7, distancia: 20, estado: 'EnRuta', chofer: 'Claudia M.', camion: 'Camión 12 · PT-3392' },
      { codigo: 'CD-02', nombre: 'Macul · San Joaquín', paradas: 5, distancia: 15, estado: 'Completada', chofer: 'Luis A.', camion: 'Camión 08 · AB-1155' },
      ...pool,
    ],
    [pool]
  );

  const assignFirstPending = () => {
    const driver = drivers.find((d) => d.id === selectedDriver);
    const truck = trucks.find((t) => t.id === selectedTruck);
    const pendingIndex = pool.findIndex((p) => p.estado === 'Pendiente');
    if (pendingIndex === -1) return;
    const updated = [...pool];
    updated[pendingIndex] = {
      ...updated[pendingIndex],
      estado: 'EnRuta',
      chofer: driver.nombre,
      camion: truck.nombre,
    };
    setPool(updated);
  };

  return (
    <DashboardTemplate
      title="Panel Coordinador"
      subtitle="Asignación de rutas, camiones y choferes (basado en AdminAsignación/RutasDelDia)"
      actions={<AccentButton variant="soft" onClick={assignFirstPending}>Asignar pendiente</AccentButton>}
    >
      <div className="grid grid-2">
        <StatCard title="Rutas totales" value={activeRoutes.length} trendLabel="Incluye pendientes" />
        <StatCard title="Flota disponible" value="2 camiones · 2 choferes" trendLabel="Listos para despacho" tone="success" />
      </div>

      <div style={{ marginTop: 18 }} />
      <div className="grid grid-2">
        <SurfaceCard>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h5 style={{ margin: 0 }}>Asignar ruta</h5>
              <p className="muted" style={{ margin: 0 }}>Cambia estado y sincroniza con móviles</p>
            </div>
            <StatusPill label="Paso 1 · Asignar" tone="info" />
          </div>
          <div className="grid" style={{ gap: 10, marginTop: 12 }}>
            <select className="form-select" value={selectedDriver} onChange={(e) => setSelectedDriver(e.target.value)}>
              {drivers.map((d) => (
                <option key={d.id} value={d.id}>{d.nombre} ({d.detalle})</option>
              ))}
            </select>
            <select className="form-select" value={selectedTruck} onChange={(e) => setSelectedTruck(e.target.value)}>
              {trucks.map((t) => (
                <option key={t.id} value={t.id}>{t.nombre} · {t.tipo}</option>
              ))}
            </select>
            <AccentButton onClick={assignFirstPending}>Asignar a la primera ruta pendiente</AccentButton>
          </div>
        </SurfaceCard>

        <SurfaceCard>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h5 style={{ margin: 0 }}>Estado global</h5>
              <p className="muted" style={{ margin: 0 }}>Basado en CapturaFotosScreen/HistorialRutas</p>
            </div>
            <StatusPill label="Paso 2 · Monitorear" tone="success" />
          </div>
          <div className="grid" style={{ gap: 10, marginTop: 12 }}>
            {activeRoutes.map((r) => (
              <RouteCard key={r.codigo} route={r} />
            ))}
          </div>
        </SurfaceCard>
      </div>

      <div style={{ marginTop: 18 }} />
      <div className="grid grid-2">
        <FleetCard title="Camiones" items={trucks} />
        <FleetCard title="Choferes" items={drivers} />
      </div>
    </DashboardTemplate>
  );
}

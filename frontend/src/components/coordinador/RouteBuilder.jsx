import React from 'react';
import AccentButton from '../../ui/atoms/AccentButton';
import StatusPill from '../../ui/atoms/StatusPill';

export default function RouteBuilder({
  open,
  routeName,
  orders,
  selectedOrders,
  selectedDriver,
  selectedTruck,
  drivers,
  trucks,
  onToggle,
  onChangeRouteName,
  onToggleOrder,
  onCreate,
}) {
  const chosenDriver = drivers.find((d) => d.id === selectedDriver);
  const chosenTruck = trucks.find((t) => t.id === selectedTruck);

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h5 style={{ margin: 0 }}>Crear ruta con órdenes del ejecutivo</h5>
          <p className="muted" style={{ margin: 0 }}>
            Selecciona órdenes, camión y conductor; la ruta puede incluir varias órdenes.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <StatusPill label="Paso 3 · Generar ruta" tone="warning" />
          <AccentButton variant="soft" onClick={onToggle}>
            {open ? 'Cerrar' : 'Crear ruta'}
          </AccentButton>
        </div>
      </div>

      {open && (
        <div className="grid" style={{ gap: 10, marginTop: 12 }}>
          <input
            className="form-control"
            placeholder="Nombre de la ruta"
            value={routeName}
            onChange={(e) => onChangeRouteName(e.target.value)}
          />

          <div className="table-responsive" style={{ maxHeight: 240, overflow: 'auto' }}>
            <table className="table align-middle">
              <thead>
                <tr>
                  <th />
                  <th>OS</th>
                  <th>Cliente</th>
                  <th>Dirección</th>
                  <th>Residuo</th>
                  <th>Destino</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td>
                      <input
                        type="checkbox"
                        checked={selectedOrders.includes(o.id)}
                        onChange={() => onToggleOrder(o.id)}
                      />
                    </td>
                    <td>{o.id}</td>
                    <td>{o.clienteNombre || 'Cliente'}</td>
                    <td>{o.direccion || '—'}</td>
                    <td>{o.tipoResiduo || '—'}</td>
                    <td>{o.destinoResiduo || '—'}</td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-muted text-center">
                      No hay órdenes de servicio cargadas.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="grid" style={{ gap: 10 }}>
            <div className="muted">
              <strong>Conductor seleccionado:</strong> {chosenDriver?.nombre} · Lic. {chosenDriver?.licencia || '—'}
            </div>
            <div className="muted">
              <strong>Camión seleccionado:</strong>{' '}
              {chosenTruck ? `${chosenTruck.marca} ${chosenTruck.modelo} · ${chosenTruck.patente}` : '—'}
            </div>
          </div>

          <AccentButton onClick={onCreate} disabled={selectedOrders.length === 0}>
            Crear ruta con {selectedOrders.length || 0} orden(es)
          </AccentButton>
        </div>
      )}
    </>
  );
}

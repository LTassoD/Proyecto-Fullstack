import React from 'react';
import AccentButton from '../../ui/atoms/AccentButton';

export default function RouteEditorModal({
  open,
  routeId,
  drivers,
  trucks,
  orders,
  selectedDriver,
  selectedTrucks,
  selectedOrders,
  selectedDate,
  onChangeDriver,
  onToggleTruck,
  onToggleOrder,
  onChangeDate,
  onClose,
  onSave,
  onUnassignOrder,
}) {
  if (!open) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)', zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', paddingTop: 40 }}>
      <div className="card" style={{ width: '90%', maxWidth: 1000, padding: 16 }}>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h5 style={{ margin: 0 }}>Editar ruta {routeId}</h5>
            <p className="muted" style={{ margin: 0 }}>Asignar chofer, camiones y órdenes de servicio; puedes desasignar OS.</p>
          </div>
          <div className="d-flex" style={{ gap: 8, alignItems: 'center' }}>
            <AccentButton variant="soft" onClick={onClose}>Cancelar</AccentButton>
            <AccentButton onClick={onSave}>Guardar cambios</AccentButton>
          </div>
        </div>

        <div className="grid" style={{ gap: 10, marginTop: 12, fontSize: '0.9rem' }}>
          <div className="grid grid-2" style={{ gap: 10 }}>
            <div>
              <div className="muted">Chofer</div>
              <select className="form-select" value={selectedDriver} onChange={(e) => onChangeDriver(e.target.value)}>
                <option value="">Selecciona chofer</option>
                {drivers.map((d) => (
                  <option key={d.id} value={d.id}>{d.nombre} ({d.licencia || '—'})</option>
                ))}
              </select>
            </div>
            <div>
              <div className="muted">Camiones (puedes seleccionar varios)</div>
              <div className="grid" style={{ gap: 8 }}>
                {trucks.map((t) => (
                  <label key={t.id} className="d-flex align-items-center" style={{ gap: 6 }}>
                    <input
                      type="checkbox"
                      checked={selectedTrucks.includes(t.id)}
                      onChange={() => onToggleTruck(t.id)}
                    />
                    <span>{t.marca} {t.modelo} · {t.patente}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-2" style={{ gap: 10 }}>
            <div>
              <div className="muted">Fecha programada</div>
              <input
                type="date"
                className="form-control"
                value={selectedDate}
                onChange={(e) => onChangeDate(e.target.value)}
              />
            </div>
          </div>

          <div>
            <div className="muted">Órdenes de servicio</div>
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
                    <th></th>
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
                      <td>
                        <AccentButton variant="soft" onClick={() => onUnassignOrder(o.id)}>
                          Desasignar
                        </AccentButton>
                      </td>
                    </tr>
                  ))}
                  {orders.length === 0 && (
                    <tr>
                      <td colSpan={7} className="text-muted text-center">No hay órdenes de servicio cargadas.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

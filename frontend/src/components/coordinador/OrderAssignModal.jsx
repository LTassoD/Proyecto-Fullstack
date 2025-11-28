import React from 'react';
import AccentButton from '../../ui/atoms/AccentButton';

export default function OrderAssignModal({
  open,
  order,
  routes,
  drivers,
  trucks,
  selectedDriver,
  selectedTruck,
  newRouteName,
  assignExistingRoute,
  onChangeDriver,
  onChangeTruck,
  onChangeRouteName,
  onChangeExistingRoute,
  onAssign,
  onClose,
}) {
  if (!open || !order) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)', zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', paddingTop: 40 }}>
      <div className="card" style={{ width: '90%', maxWidth: 900, padding: 16 }}>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h5 style={{ margin: 0 }}>Asignar OS {order.id}</h5>
            <p className="muted" style={{ margin: 0 }}>Crea una ruta nueva o asigna a una existente.</p>
          </div>
          <AccentButton variant="soft" onClick={onClose}>Cerrar</AccentButton>
        </div>
        <div className="grid" style={{ gap: 10, marginTop: 12, fontSize: '0.9rem' }}>
          <div className="muted">Seleccionar ruta existente</div>
          <select
            className="form-select"
            value={assignExistingRoute}
            onChange={(e) => onChangeExistingRoute(e.target.value)}
          >
            <option value="">(Crear ruta nueva)</option>
            {routes.map((r) => (
              <option key={r.codigo} value={r.codigo}>
                {r.codigo} · {r.nombre}
              </option>
            ))}
          </select>

          {assignExistingRoute === '' && (
            <>
              <div className="muted">Nueva ruta</div>
              <input
                className="form-control"
                placeholder="Nombre de la ruta"
                value={newRouteName}
                onChange={(e) => onChangeRouteName(e.target.value)}
              />
              <div className="grid grid-2" style={{ gap: 10 }}>
                <div>
                  <div className="muted">Chofer</div>
                  <select className="form-select" value={selectedDriver} onChange={(e) => onChangeDriver(e.target.value)}>
                    {drivers.map((d) => (
                      <option key={d.id} value={d.id}>{d.nombre} ({d.licencia || '—'})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <div className="muted">Camión</div>
                  <select className="form-select" value={selectedTruck} onChange={(e) => onChangeTruck(e.target.value)}>
                    {trucks.map((t) => (
                      <option key={t.id} value={t.id}>{t.marca} {t.modelo} · {t.patente}</option>
                    ))}
                  </select>
                </div>
              </div>
            </>
          )}

          <div className="d-flex justify-content-end" style={{ gap: 8 }}>
            <AccentButton onClick={onAssign}>Guardar asignación</AccentButton>
          </div>
        </div>
      </div>
    </div>
  );
}

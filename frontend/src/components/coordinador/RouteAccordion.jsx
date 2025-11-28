import React from 'react';
import SurfaceCard from '../../ui/atoms/SurfaceCard';
import StatusPill from '../../ui/atoms/StatusPill';
import AccentButton from '../../ui/atoms/AccentButton';

export default function RouteAccordion({ routes, expanded, onToggle }) {
  return (
    <>
      {routes
        .filter((r) => r.ordenes && r.ordenes.length > 0)
        .map((r) => (
          <SurfaceCard key={r.codigo} style={{ marginTop: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h6 style={{ margin: 0 }}>Ruta {r.codigo}</h6>
                <p className="muted" style={{ margin: 0 }}>{r.nombre}</p>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <StatusPill label={`${r.paradas} órdenes`} tone="info" />
                <AccentButton variant="soft" onClick={() => onToggle(r.codigo)}>
                  {expanded[r.codigo] ? 'Ocultar' : 'Ver detalle'}
                </AccentButton>
              </div>
            </div>
            {expanded[r.codigo] && (
              <>
                <p className="muted" style={{ margin: '6px 0' }}>
                  Conductor: {r.chofer} ({r.choferDetalle}) · Camión: {r.camion} ({r.camionDetalle})
                </p>
                <div className="table-responsive">
                  <table className="table align-middle">
                    <thead>
                      <tr>
                        <th>OS</th>
                        <th>Cliente</th>
                        <th>Dirección</th>
                        <th>Residuo</th>
                        <th>Destino</th>
                      </tr>
                    </thead>
                    <tbody>
                      {r.ordenes.map((o) => (
                        <tr key={o.id}>
                          <td>{o.id}</td>
                          <td>{o.clienteNombre || 'Cliente'}</td>
                          <td>{o.direccion || '—'}</td>
                          <td>{o.tipoResiduo || '—'}</td>
                          <td>{o.destinoResiduo || '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </SurfaceCard>
        ))}
    </>
  );
}

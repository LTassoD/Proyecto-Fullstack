import React from 'react';
import AccentButton from '../../ui/atoms/AccentButton';

export default function UnassignedOrdersTable({ orders, onAssign }) {
  return (
    <div className="table-responsive mt-2">
      <table className="table align-middle">
        <thead>
          <tr>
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
              <td>{o.id}</td>
              <td>{o.clienteNombre || 'Cliente'}</td>
              <td>{o.direccion || '—'}</td>
              <td>{o.tipoResiduo || '—'}</td>
              <td>{o.destinoResiduo || '—'}</td>
              <td>
                <AccentButton variant="soft" onClick={() => onAssign(o)}>Asignar</AccentButton>
              </td>
            </tr>
          ))}
          {orders.length === 0 && (
            <tr>
              <td colSpan={6} className="text-center text-muted">No hay órdenes sin asignar.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

import SurfaceCard from '../../ui/atoms/SurfaceCard';

export default function OrdenesTable({ ordenes, onEstadoChange }) {
  return (
    <SurfaceCard>
      <h5>Órdenes recientes</h5>
      <div className="table-responsive mt-2">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Dirección retiro</th>
              <th>Fecha retiro</th>
              <th>Tipo retiro</th>
              <th>Vehículo</th>
              <th>Disp. final</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {ordenes.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.cliente?.nombre || '—'}</td>
                <td>{p.direccionRetiro}</td>
                <td>{p.fechaRetiro}</td>
                <td>{p.tipoRetiro}</td>
                <td>{p.tipoVehiculo}</td>
                <td>{p.clienteDisposicion} · {p.direccionDisposicion}</td>
                <td>
                  <select
                    className="form-select form-select-sm"
                    value={p.estado}
                    onChange={(e) => onEstadoChange(p.id, e.target.value)}
                  >
                    <option value="CREADA">Creada</option>
                    <option value="EN_RUTA">En ruta</option>
                    <option value="COMPLETADA">Completada</option>
                  </select>
                </td>
              </tr>
            ))}
            {ordenes.length === 0 && (
              <tr>
                <td colSpan={8} className="text-center text-muted">
                  No hay órdenes aún.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </SurfaceCard>
  );
}

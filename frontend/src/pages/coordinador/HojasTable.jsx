import SurfaceCard from '../../ui/atoms/SurfaceCard';

export default function HojasTable({ hojas, onDelete, loading }) {
  return (
    <SurfaceCard>
      <h5>Hojas de ruta</h5>
      <div className="table-responsive mt-2">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>Servicio</th>
              <th>Conductor</th>
              <th>Camión</th>
              <th>Cliente</th>
              <th>Dirección</th>
              <th>Tipo retiro</th>
              <th>Disp. final</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {hojas.map((h) => (
              <tr key={h.id}>
                <td>{h.idServicio}</td>
                <td>{h.nombreConductor}</td>
                <td>{h.patenteCamion}</td>
                <td>{h.nombreCliente}</td>
                <td>{h.direccionCliente}</td>
                <td>{h.tipoRetiro}</td>
                <td>{h.clienteDisposicionFinal} · {h.direccionDisposicionFinal}</td>
                <td className="text-end">
                  <button className="btn btn-outline-danger btn-sm" onClick={() => onDelete(h.id)} disabled={loading}>Eliminar</button>
                </td>
              </tr>
            ))}
            {hojas.length === 0 && (
              <tr>
                <td colSpan={8} className="text-center text-muted">
                  No hay hojas de ruta todavía.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </SurfaceCard>
  );
}

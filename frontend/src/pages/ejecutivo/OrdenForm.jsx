import SurfaceCard from '../../ui/atoms/SurfaceCard';
import AccentButton from '../../ui/atoms/AccentButton';

export default function OrdenForm({ show, toggle, form, onChange, onSubmit, clientes, nextId, loading }) {
  return (
    <SurfaceCard>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h5 style={{ marginBottom: 0 }}>Nueva orden de servicio</h5>
        <AccentButton variant="soft" onClick={toggle}>
          {show ? 'Cerrar' : 'Crear'}
        </AccentButton>
      </div>
      {show && (
        <form className="grid" style={{ gap: 10 }} onSubmit={onSubmit}>
          <select
            className="form-select"
            value={form.clienteId}
            onChange={(e) => onChange({ ...form, clienteId: e.target.value })}
          >
            <option value="">Seleccione cliente</option>
            {clientes.map((c) => (
              <option key={c.id} value={c.id}>{c.nombre} - {c.rut}</option>
            ))}
          </select>
          <input className="form-control" placeholder="Dirección retiro" value={form.direccionRetiro} onChange={(e) => onChange({ ...form, direccionRetiro: e.target.value })} required />
          <div className="grid grid-2" style={{ gap: 10 }}>
            <input className="form-control" type="date" value={form.fechaRetiro} onChange={(e) => onChange({ ...form, fechaRetiro: e.target.value })} required />
            <input className="form-control" placeholder="Tipo de retiro" value={form.tipoRetiro} onChange={(e) => onChange({ ...form, tipoRetiro: e.target.value })} required />
          </div>
          <input className="form-control" placeholder="Tipo de vehículo" value={form.tipoVehiculo} onChange={(e) => onChange({ ...form, tipoVehiculo: e.target.value })} required />
          <div className="muted">Disposición final</div>
          <input className="form-control" placeholder="Cliente disposición" value={form.clienteDisposicion} onChange={(e) => onChange({ ...form, clienteDisposicion: e.target.value })} />
          <input className="form-control" placeholder="Dirección disposición" value={form.direccionDisposicion} onChange={(e) => onChange({ ...form, direccionDisposicion: e.target.value })} />
          <select className="form-select" value={form.estado} onChange={(e) => onChange({ ...form, estado: e.target.value })}>
            <option value="CREADA">Creada</option>
            <option value="EN_RUTA">En ruta</option>
            <option value="COMPLETADA">Completada</option>
          </select>
          <div className="muted">ID sugerido (correlativo local): {nextId}</div>
          <div style={{ textAlign: 'right' }}>
            <AccentButton type="submit" disabled={loading}>{loading ? 'Guardando...' : 'Crear orden'}</AccentButton>
          </div>
        </form>
      )}
    </SurfaceCard>
  );
}

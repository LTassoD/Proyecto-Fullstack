import SurfaceCard from '../../ui/atoms/SurfaceCard';
import AccentButton from '../../ui/atoms/AccentButton';

export default function HojaForm({ show, toggle, form, onChange, onSubmit, loading, ordenes = [], conductores = [], camiones = [], onSelectOrden, onSelectConductor, onSelectCamion }) {
  return (
    <SurfaceCard>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h5 style={{ margin: 0 }}>Crear hoja de ruta</h5>
        <AccentButton variant="soft" onClick={toggle}>
          {show ? 'Cerrar' : 'Nuevo'}
        </AccentButton>
      </div>
      {show && (
        <form className="grid" style={{ gap: 10 }} onSubmit={onSubmit}>
          <div className="grid grid-2" style={{ gap: 10 }}>
            <select className="form-select" value={form.idServicio} onChange={(e) => onSelectOrden?.(e.target.value)}>
              <option value="">Seleccionar orden de servicio</option>
              {ordenes.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.id} - {o.cliente?.nombre || 'Sin cliente'} - {o.direccionRetiro || 'Sin dirección'}
                </option>
              ))}
            </select>
            <input className="form-control" placeholder="ID servicio" value={form.idServicio} onChange={(e) => onChange({ ...form, idServicio: e.target.value })} required />
          </div>
          <div className="grid grid-2" style={{ gap: 10 }}>
            <select className="form-select" value={form.conductorId} onChange={(e) => onSelectConductor?.(e.target.value)}>
              <option value="">Seleccionar conductor</option>
              {conductores.map((c) => (
                <option key={c.id} value={c.id}>{c.nombre} - {c.rut}</option>
              ))}
            </select>
            <select className="form-select" value={form.camionId} onChange={(e) => onSelectCamion?.(e.target.value)}>
              <option value="">Seleccionar camión</option>
              {camiones.map((c) => (
                <option key={c.id} value={c.id}>{c.patente} - {c.tipoCamion}</option>
              ))}
            </select>
          </div>
          <input className="form-control" placeholder="Conductor" value={form.nombreConductor} onChange={(e) => onChange({ ...form, nombreConductor: e.target.value })} required />
          <input className="form-control" placeholder="Patente camión" value={form.patenteCamion} onChange={(e) => onChange({ ...form, patenteCamion: e.target.value })} required />
          <input className="form-control" placeholder="Tipo contenedor" value={form.tipoContenedor} onChange={(e) => onChange({ ...form, tipoContenedor: e.target.value })} />
          <div className="grid grid-2" style={{ gap: 10 }}>
            <input className="form-control" placeholder="Nombre cliente" value={form.nombreCliente} onChange={(e) => onChange({ ...form, nombreCliente: e.target.value })} required />
            <input className="form-control" placeholder="Dirección cliente" value={form.direccionCliente} onChange={(e) => onChange({ ...form, direccionCliente: e.target.value })} required />
          </div>
          <div className="grid grid-2" style={{ gap: 10 }}>
            <input className="form-control" placeholder="Tipo retiro" value={form.tipoRetiro} onChange={(e) => onChange({ ...form, tipoRetiro: e.target.value })} required />
            <input className="form-control" placeholder="Cliente disposición final" value={form.clienteDisposicionFinal} onChange={(e) => onChange({ ...form, clienteDisposicionFinal: e.target.value })} />
          </div>
          <input className="form-control" placeholder="Dirección disposición final" value={form.direccionDisposicionFinal} onChange={(e) => onChange({ ...form, direccionDisposicionFinal: e.target.value })} />
          <div style={{ textAlign: 'right' }}>
            <AccentButton type="submit" disabled={loading}>{loading ? 'Guardando...' : 'Guardar hoja'}</AccentButton>
          </div>
        </form>
      )}
    </SurfaceCard>
  );
}

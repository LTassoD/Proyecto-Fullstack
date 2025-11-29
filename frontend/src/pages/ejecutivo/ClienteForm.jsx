import SurfaceCard from '../../ui/atoms/SurfaceCard';
import AccentButton from '../../ui/atoms/AccentButton';

export default function ClienteForm({ show, toggle, form, onChange, onSubmit, loading }) {
  return (
    <SurfaceCard>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h5 style={{ marginBottom: 0 }}>Crear cliente</h5>
        <AccentButton variant="soft" onClick={toggle}>
          {show ? 'Cerrar' : 'Nuevo cliente'}
        </AccentButton>
      </div>
      {show && (
        <form className="grid" style={{ gap: 10 }} onSubmit={onSubmit}>
          <input className="form-control" placeholder="Nombre cliente" value={form.nombre} onChange={(e) => onChange({ ...form, nombre: e.target.value })} required />
          <input className="form-control" placeholder="RUT" value={form.rut} onChange={(e) => onChange({ ...form, rut: e.target.value })} required />
          <input className="form-control" placeholder="Dirección" value={form.direccion} onChange={(e) => onChange({ ...form, direccion: e.target.value })} required />
          <div className="grid grid-2" style={{ gap: 10 }}>
            <input className="form-control" placeholder="Contacto nombre" value={form.contactoNombre} onChange={(e) => onChange({ ...form, contactoNombre: e.target.value })} />
            <input className="form-control" placeholder="Contacto teléfono" value={form.contactoTelefono} onChange={(e) => onChange({ ...form, contactoTelefono: e.target.value })} />
          </div>
          <div style={{ textAlign: 'right' }}>
            <AccentButton type="submit" disabled={loading}>{loading ? 'Guardando...' : 'Guardar cliente'}</AccentButton>
          </div>
        </form>
      )}
    </SurfaceCard>
  );
}

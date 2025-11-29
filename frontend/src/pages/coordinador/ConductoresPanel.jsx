import AccentButton from '../../ui/atoms/AccentButton';

export default function ConductoresPanel({ show, toggle, form, onChange, onSubmit, list, onEdit, onDelete, loading }) {
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h5 style={{ margin: 0 }}>Conductores</h5>
        <AccentButton variant="soft" onClick={toggle}>{show ? 'Ocultar' : 'Ver'}</AccentButton>
      </div>
      {show && (
        <>
          <form className="grid" style={{ gap: 8, marginBottom: 12 }} onSubmit={onSubmit}>
            <div className="muted">{form.id ? 'Editar conductor' : 'Nuevo conductor'}</div>
            <div className="grid grid-2" style={{ gap: 8 }}>
              <input className="form-control" placeholder="Nombre" value={form.nombre} onChange={(e) => onChange({ ...form, nombre: e.target.value })} required />
              <input className="form-control" placeholder="RUT" value={form.rut} onChange={(e) => onChange({ ...form, rut: e.target.value })} required />
            </div>
            <div className="grid grid-2" style={{ gap: 8 }}>
              <input className="form-control" placeholder="Licencia" value={form.licencia} onChange={(e) => onChange({ ...form, licencia: e.target.value })} />
              <input className="form-control" placeholder="Acreditaciones" value={form.acreditaciones} onChange={(e) => onChange({ ...form, acreditaciones: e.target.value })} />
            </div>
            <div style={{ textAlign: 'right' }}>
              <AccentButton type="submit" disabled={loading}>{loading ? 'Guardando...' : form.id ? 'Actualizar' : 'Crear conductor'}</AccentButton>
            </div>
          </form>

          <div className="table-responsive mb-3">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>RUT</th>
                  <th>Licencia</th>
                  <th>Acreditaciones</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {list.map((c) => (
                  <tr key={c.id}>
                    <td>{c.id}</td>
                    <td>{c.nombre}</td>
                    <td>{c.rut}</td>
                    <td>{c.licencia}</td>
                    <td>{c.acreditaciones}</td>
                    <td className="text-end d-flex gap-2 justify-content-end">
                      <button className="btn btn-outline-primary btn-sm" type="button" onClick={() => onEdit(c)} disabled={loading}>Editar</button>
                      <button className="btn btn-outline-danger btn-sm" type="button" onClick={() => onDelete(c.id)} disabled={loading}>Eliminar</button>
                    </td>
                  </tr>
                ))}
                {list.length === 0 && <tr><td colSpan={6} className="text-center text-muted">Sin conductores</td></tr>}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

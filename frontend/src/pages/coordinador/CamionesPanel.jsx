import AccentButton from '../../ui/atoms/AccentButton';
import StatusPill from '../../ui/atoms/StatusPill';
import { getVencimientoEstado } from './utils';

export default function CamionesPanel({ show, toggle, form, onChange, onSubmit, list, onEdit, onDelete, loading }) {
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h5 style={{ margin: 0 }}>Camiones</h5>
        <AccentButton variant="soft" onClick={toggle}>{show ? 'Ocultar' : 'Ver'}</AccentButton>
      </div>
      {show && (
        <>
          <form className="grid" style={{ gap: 8, marginBottom: 12 }} onSubmit={onSubmit}>
            <div className="muted">{form.id ? 'Editar camión' : 'Nuevo camión'}</div>
            <div className="grid grid-3" style={{ gap: 8 }}>
              <input className="form-control" placeholder="Patente" value={form.patente} onChange={(e) => onChange({ ...form, patente: e.target.value })} required />
              <input className="form-control" placeholder="Tipo" value={form.tipoCamion} onChange={(e) => onChange({ ...form, tipoCamion: e.target.value })} />
              <input className="form-control" type="date" placeholder="Venc. revisión" value={form.vencimientoRevision || ''} onChange={(e) => onChange({ ...form, vencimientoRevision: e.target.value })} />
            </div>
            <div style={{ textAlign: 'right' }}>
              <AccentButton type="submit" disabled={loading}>{loading ? 'Guardando...' : form.id ? 'Actualizar' : 'Crear camión'}</AccentButton>
            </div>
          </form>

          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Patente</th>
                  <th>Tipo</th>
                  <th>Venc. revisión</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {list.map((c) => (
                  <tr key={c.id}>
                    <td>{c.id}</td>
                    <td>{c.patente}</td>
                    <td>{c.tipoCamion}</td>
                    <td>
                      <div className="d-flex flex-column">
                        <span>{c.vencimientoRevision || '—'}</span>
                        {c.vencimientoRevision && (() => {
                          const estado = getVencimientoEstado(c.vencimientoRevision);
                          return <StatusPill tone={estado.tone}>{estado.label}</StatusPill>;
                        })()}
                      </div>
                    </td>
                    <td className="text-end d-flex gap-2 justify-content-end">
                      <button className="btn btn-outline-primary btn-sm" type="button" onClick={() => onEdit(c)} disabled={loading}>Editar</button>
                      <button className="btn btn-outline-danger btn-sm" type="button" onClick={() => onDelete(c.id)} disabled={loading}>Eliminar</button>
                    </td>
                  </tr>
                ))}
                {list.length === 0 && <tr><td colSpan={5} className="text-center text-muted">Sin camiones</td></tr>}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

import React from 'react';
import AccentButton from '../../ui/atoms/AccentButton';
import StatusPill from '../../ui/atoms/StatusPill';

export default function DriverPanel({
  drivers,
  driverForm,
  editingDriverId,
  showDriverForm,
  onToggleForm,
  onChangeForm,
  onSave,
  onEdit,
  onCancelEdit,
}) {
  return (
    <>
      <div className="d-flex justify-content-between align-items-center">
        <h5 style={{ margin: 0 }}>Conductores</h5>
        <div className="d-flex" style={{ gap: 8, alignItems: 'center' }}>
          <StatusPill label={editingDriverId ? 'Editando' : 'Nuevo'} tone={editingDriverId ? 'warning' : 'info'} />
          <AccentButton variant="soft" onClick={onToggleForm}>
            {showDriverForm ? 'Cerrar' : 'Crear/editar'}
          </AccentButton>
        </div>
      </div>

      {showDriverForm && (
        <div className="grid" style={{ gap: 10, marginTop: 10, fontSize: '0.9rem' }}>
          <input
            className="form-control"
            placeholder="ID (opcional)"
            value={driverForm.id}
            onChange={(e) => onChangeForm('id', e.target.value)}
          />
          <input
            className="form-control"
            placeholder="Nombre"
            value={driverForm.nombre}
            onChange={(e) => onChangeForm('nombre', e.target.value)}
          />
          <div className="grid grid-2" style={{ gap: 8 }}>
            <input
              className="form-control"
              placeholder="RUT"
              value={driverForm.rut}
              onChange={(e) => onChangeForm('rut', e.target.value)}
            />
            <input
              className="form-control"
              placeholder="Teléfono"
              value={driverForm.telefono}
              onChange={(e) => onChangeForm('telefono', e.target.value)}
            />
          </div>
          <div className="grid grid-2" style={{ gap: 8 }}>
            <input
              className="form-control"
              placeholder="Licencia"
              value={driverForm.licencia}
              onChange={(e) => onChangeForm('licencia', e.target.value)}
            />
            <input
              className="form-control"
              placeholder="Acreditaciones (opcional)"
              value={driverForm.acreditaciones}
              onChange={(e) => onChangeForm('acreditaciones', e.target.value)}
            />
          </div>
          <div className="d-flex justify-content-end" style={{ gap: 8 }}>
            {editingDriverId && (
              <AccentButton variant="soft" onClick={onCancelEdit}>
                Cancelar
              </AccentButton>
            )}
            <AccentButton onClick={onSave}>{editingDriverId ? 'Actualizar' : 'Crear'} conductor</AccentButton>
          </div>
        </div>
      )}

      <div style={{ marginTop: 12 }}>
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>RUT</th>
                <th>Teléfono</th>
                <th>Licencia</th>
                <th>Acreditaciones</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {drivers.map((d) => (
                <tr key={d.id}>
                  <td>{d.nombre}</td>
                  <td>{d.rut}</td>
                  <td>{d.telefono}</td>
                  <td>{d.licencia}</td>
                  <td>{d.acreditaciones || '—'}</td>
                  <td>
                    <AccentButton variant="soft" onClick={() => onEdit(d.id)}>
                      Editar
                    </AccentButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

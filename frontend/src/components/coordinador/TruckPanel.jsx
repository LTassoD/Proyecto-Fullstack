import React from 'react';
import AccentButton from '../../ui/atoms/AccentButton';
import StatusPill from '../../ui/atoms/StatusPill';
import { revisionStatus } from './helpers';

export default function TruckPanel({
  trucks,
  truckForm,
  revisionAlert,
  editingTruckId,
  showTruckForm,
  onToggleForm,
  onChangeForm,
  onSave,
  onEdit,
  onCancelEdit,
}) {
  return (
    <>
      <div className="d-flex justify-content-between align-items-center">
        <h5 style={{ margin: 0 }}>Camiones</h5>
        <div className="d-flex" style={{ gap: 8, alignItems: 'center' }}>
          <StatusPill label={editingTruckId ? 'Editando' : 'Nuevo'} tone={editingTruckId ? 'warning' : 'info'} />
          <AccentButton variant="soft" onClick={onToggleForm}>
            {showTruckForm ? 'Cerrar' : 'Crear/editar'}
          </AccentButton>
        </div>
      </div>

      {showTruckForm && (
        <div className="grid" style={{ gap: 10, marginTop: 10 }}>
          <input
            className="form-control"
            placeholder="ID (opcional)"
            value={truckForm.id}
            onChange={(e) => onChangeForm('id', e.target.value)}
          />
          <div className="grid grid-2" style={{ gap: 8 }}>
            <input
              className="form-control"
              placeholder="Patente"
              value={truckForm.patente}
              onChange={(e) => onChangeForm('patente', e.target.value)}
            />
            <input
              className="form-control"
              placeholder="Tipo de camión"
              value={truckForm.tipo}
              onChange={(e) => onChangeForm('tipo', e.target.value)}
            />
          </div>
          <div className="grid grid-2" style={{ gap: 8 }}>
            <input
              className="form-control"
              placeholder="Marca"
              value={truckForm.marca}
              onChange={(e) => onChangeForm('marca', e.target.value)}
            />
            <input
              className="form-control"
              placeholder="Modelo"
              value={truckForm.modelo}
              onChange={(e) => onChangeForm('modelo', e.target.value)}
            />
          </div>
          <input
            className="form-control"
            type="date"
            placeholder="Fecha vencimiento revisión técnica"
            value={truckForm.revision}
            onChange={(e) => onChangeForm('revision', e.target.value)}
          />
          {revisionAlert && (
            <div className={`alert alert-${revisionAlert.tone}`} style={{ margin: 0 }}>
              {revisionAlert.text}
            </div>
          )}
          <div className="d-flex justify-content-end" style={{ gap: 8 }}>
            {editingTruckId && (
              <AccentButton variant="soft" onClick={onCancelEdit}>
                Cancelar
              </AccentButton>
            )}
            <AccentButton onClick={onSave}>{editingTruckId ? 'Actualizar' : 'Crear'} camión</AccentButton>
          </div>
        </div>
      )}

      <div style={{ marginTop: 12 }}>
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>ID</th>
                <th>Patente</th>
                <th>Marca</th>
                <th>Modelo</th>
                <th>Tipo</th>
                <th>Estado</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {trucks.map((t) => (
                <tr key={t.id}>
                  <td>{t.id}</td>
                  <td>{t.patente}</td>
                  <td>{t.marca}</td>
                  <td>{t.modelo}</td>
                  <td>{t.tipo}</td>
                  <td>
                    {(() => {
                      const s = revisionStatus(t.revision);
                      return <StatusPill label={s.label} tone={s.tone} />;
                    })()}
                  </td>
                  <td>
                    <AccentButton variant="soft" onClick={() => onEdit(t.id)}>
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

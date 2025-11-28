import { useEffect, useMemo, useState } from 'react';
import DashboardTemplate from '../ui/templates/DashboardTemplate';
import StatCard from '../ui/molecules/StatCard';
import SurfaceCard from '../ui/atoms/SurfaceCard';
import AccentButton from '../ui/atoms/AccentButton';
import {
  fetchOrdenes,
  createOrden,
  updateOrdenEstado,
  fetchClientes,
  createCliente
} from '../services/api';

export default function EjecutivoDashboard() {
  const [ordenes, setOrdenes] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [formCliente, setFormCliente] = useState({
    nombre: '',
    rut: '',
    direccion: '',
    contactoNombre: '',
    contactoTelefono: ''
  });
  const [formOrden, setFormOrden] = useState({
    clienteId: '',
    direccionRetiro: '',
    fechaRetiro: '',
    tipoRetiro: '',
    tipoVehiculo: '',
    clienteDisposicion: '',
    direccionDisposicion: '',
    estado: 'CREADA'
  });
  const [loading, setLoading] = useState(false);
  const [showCrearOrden, setShowCrearOrden] = useState(false);
  const [showCrearCliente, setShowCrearCliente] = useState(false);
  const [error, setError] = useState(null);

  const load = async () => {
    try {
      const dataOrdenes = await fetchOrdenes();
      const dataClientes = await fetchClientes();
      setOrdenes(dataOrdenes);
      setClientes(dataClientes);
      setError(null);
    } catch (err) {
      setError(err.message || 'Error al cargar datos');
    }
  };

  useEffect(() => {
    load();
  }, []);

  const nextId = useMemo(() => {
    const numeric = ordenes
      .map((p) => Number(String(p.id).replace(/\D/g, '')))
      .filter((n) => !Number.isNaN(n));
    const max = numeric.length ? Math.max(...numeric) : 0;
    return max + 1;
  }, [ordenes]);

  const handleCreateOrden = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createOrden(
        {
          direccionRetiro: formOrden.direccionRetiro,
          fechaRetiro: formOrden.fechaRetiro,
          tipoRetiro: formOrden.tipoRetiro,
          tipoVehiculo: formOrden.tipoVehiculo,
          clienteDisposicion: formOrden.clienteDisposicion,
          direccionDisposicion: formOrden.direccionDisposicion,
          estado: formOrden.estado
        },
        formOrden.clienteId || null
      );
      setFormOrden({
        clienteId: '',
        direccionRetiro: '',
        fechaRetiro: '',
        tipoRetiro: '',
        tipoVehiculo: '',
        clienteDisposicion: '',
        direccionDisposicion: '',
        estado: 'CREADA'
      });
      setShowCrearOrden(false);
      await load();
    } catch (err) {
      setError(err.message || 'Error al crear orden');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCliente = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createCliente(formCliente);
      setFormCliente({
        nombre: '',
        rut: '',
        direccion: '',
        contactoNombre: '',
        contactoTelefono: ''
      });
      setShowCrearCliente(false);
      await load();
    } catch (err) {
      setError(err.message || 'Error al crear cliente');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardTemplate
      title="Panel Ejecutivo"
      subtitle="Crear órdenes de servicio, registrar clientes y monitorear estado"
      actions={<AccentButton onClick={() => load()} variant="soft">Refrescar</AccentButton>}
    >
      <div className="grid grid-3">
        <StatCard title="Órdenes" value={ordenes.length || 0} trendLabel="Totales" />
        <StatCard title="Clientes" value={clientes.length || 0} trendLabel="Registrados" tone="info" />
        <StatCard title="Pendientes" value={ordenes.filter((o) => o.estado === 'CREADA').length} trendLabel="Por despachar" tone="warning" />
      </div>

      <div style={{ marginTop: 18 }} />
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="grid grid-2">
        <SurfaceCard>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h5 style={{ marginBottom: 0 }}>Nueva orden de servicio</h5>
            <AccentButton variant="soft" onClick={() => setShowCrearOrden((v) => !v)}>
              {showCrearOrden ? 'Cerrar' : 'Crear'}
            </AccentButton>
          </div>
          {showCrearOrden && (
            <form className="grid" style={{ gap: 10 }} onSubmit={handleCreateOrden}>
              <select
                className="form-select"
                value={formOrden.clienteId}
                onChange={(e) => setFormOrden({ ...formOrden, clienteId: e.target.value })}
              >
                <option value="">Seleccione cliente</option>
                {clientes.map((c) => (
                  <option key={c.id} value={c.id}>{c.nombre} - {c.rut}</option>
                ))}
              </select>
              <input className="form-control" placeholder="Dirección retiro" value={formOrden.direccionRetiro} onChange={(e) => setFormOrden({ ...formOrden, direccionRetiro: e.target.value })} required />
              <div className="grid grid-2" style={{ gap: 10 }}>
                <input className="form-control" type="date" value={formOrden.fechaRetiro} onChange={(e) => setFormOrden({ ...formOrden, fechaRetiro: e.target.value })} required />
                <input className="form-control" placeholder="Tipo de retiro" value={formOrden.tipoRetiro} onChange={(e) => setFormOrden({ ...formOrden, tipoRetiro: e.target.value })} required />
              </div>
              <input className="form-control" placeholder="Tipo de vehículo" value={formOrden.tipoVehiculo} onChange={(e) => setFormOrden({ ...formOrden, tipoVehiculo: e.target.value })} required />
              <div className="muted">Disposición final</div>
              <input className="form-control" placeholder="Cliente disposición" value={formOrden.clienteDisposicion} onChange={(e) => setFormOrden({ ...formOrden, clienteDisposicion: e.target.value })} />
              <input className="form-control" placeholder="Dirección disposición" value={formOrden.direccionDisposicion} onChange={(e) => setFormOrden({ ...formOrden, direccionDisposicion: e.target.value })} />
              <select className="form-select" value={formOrden.estado} onChange={(e) => setFormOrden({ ...formOrden, estado: e.target.value })}>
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

        <SurfaceCard>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h5 style={{ marginBottom: 0 }}>Crear cliente</h5>
            <AccentButton variant="soft" onClick={() => setShowCrearCliente((v) => !v)}>
              {showCrearCliente ? 'Cerrar' : 'Nuevo cliente'}
            </AccentButton>
          </div>
          {showCrearCliente && (
            <form className="grid" style={{ gap: 10 }} onSubmit={handleCreateCliente}>
              <input className="form-control" placeholder="Nombre cliente" value={formCliente.nombre} onChange={(e) => setFormCliente({ ...formCliente, nombre: e.target.value })} required />
              <input className="form-control" placeholder="RUT" value={formCliente.rut} onChange={(e) => setFormCliente({ ...formCliente, rut: e.target.value })} required />
              <input className="form-control" placeholder="Dirección" value={formCliente.direccion} onChange={(e) => setFormCliente({ ...formCliente, direccion: e.target.value })} required />
              <div className="grid grid-2" style={{ gap: 10 }}>
                <input className="form-control" placeholder="Contacto nombre" value={formCliente.contactoNombre} onChange={(e) => setFormCliente({ ...formCliente, contactoNombre: e.target.value })} />
                <input className="form-control" placeholder="Contacto teléfono" value={formCliente.contactoTelefono} onChange={(e) => setFormCliente({ ...formCliente, contactoTelefono: e.target.value })} />
              </div>
              <div style={{ textAlign: 'right' }}>
                <AccentButton type="submit" disabled={loading}>{loading ? 'Guardando...' : 'Guardar cliente'}</AccentButton>
              </div>
            </form>
          )}
        </SurfaceCard>
      </div>

      <div style={{ marginTop: 18 }} />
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
                      onChange={(e) => updateOrdenEstado(p.id, e.target.value).then(load)}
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
    </DashboardTemplate>
  );
}

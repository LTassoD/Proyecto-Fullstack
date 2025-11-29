import { useEffect, useMemo, useState } from 'react';
import DashboardTemplate from '../ui/templates/DashboardTemplate';
import StatCard from '../ui/molecules/StatCard';
import SurfaceCard from '../ui/atoms/SurfaceCard';
import AccentButton from '../ui/atoms/AccentButton';
import StatusPill from '../ui/atoms/StatusPill';
import {
  fetchOrdenes,
  fetchConductores,
  fetchCamiones,
  fetchHojasRuta,
  createHojaRuta,
  deleteHojaRuta,
  createConductor,
  updateConductor,
  deleteConductor,
  createCamion,
  updateCamion,
  deleteCamion
} from '../services/api';

export default function CoordinadorDashboard() {
  const [ordenes, setOrdenes] = useState([]);
  const [conductores, setConductores] = useState([]);
  const [camiones, setCamiones] = useState([]);
  const [hojas, setHojas] = useState([]);
  const [showHoja, setShowHoja] = useState(false);
  const [showCamiones, setShowCamiones] = useState(false);
  const [showConductores, setShowConductores] = useState(false);
  const [editingConductor, setEditingConductor] = useState(null);
  const [editingCamion, setEditingCamion] = useState(null);
  const [formHoja, setFormHoja] = useState({
    idServicio: '',
    nombreConductor: '',
    patenteCamion: '',
    tipoContenedor: '',
    nombreCliente: '',
    direccionCliente: '',
    tipoRetiro: '',
    clienteDisposicionFinal: '',
    direccionDisposicionFinal: ''
  });
  const [formConductor, setFormConductor] = useState({
    nombre: '', rut: '', licencia: '', acreditaciones: ''
  });
  const [formCamion, setFormCamion] = useState({
    patente: '', tipoCamion: '', vencimientoRevision: ''
  });
  const [error, setError] = useState(null);
  const [loadingHoja, setLoadingHoja] = useState(false);
  const [loadingConductor, setLoadingConductor] = useState(false);
  const [loadingCamion, setLoadingCamion] = useState(false);

  const getVencimientoEstado = (fecha) => {
    if (!fecha) {
      return { label: 'Sin fecha', tone: 'muted' };
    }
    const hoy = new Date();
    const vencimiento = new Date(fecha);
    if (Number.isNaN(vencimiento.getTime())) {
      return { label: 'Fecha inválida', tone: 'muted' };
    }
    const diffMs = vencimiento.getTime() - hoy.getTime();
    const diffDias = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    if (diffDias < 0) {
      return { label: 'Vencida', tone: 'danger' };
    }
    if (diffDias <= 7) {
      return { label: 'Próximo a vencer', tone: 'warning' };
    }
    return { label: 'Vigente', tone: 'success' };
  };

  const loadAll = async () => {
    try {
      const [os, cond, cam, hr] = await Promise.all([
        fetchOrdenes('EN_RUTA').catch(() => []),
        fetchConductores().catch(() => []),
        fetchCamiones().catch(() => []),
        fetchHojasRuta().catch(() => [])
      ]);
      setOrdenes(os);
      setConductores(cond);
      setCamiones(cam);
      setHojas(hr);
      setError(null);
    } catch (err) {
      setError(err.message || 'Error al cargar datos');
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const rutasActivas = useMemo(() => hojas.length, [hojas]);
  const ordenesPendientes = useMemo(() => ordenes.length, [ordenes]);

  const handleCreateHoja = async (e) => {
    e.preventDefault();
    setLoadingHoja(true);
    try {
      await createHojaRuta(formHoja);
      setFormHoja({
        idServicio: '',
        nombreConductor: '',
        patenteCamion: '',
        tipoContenedor: '',
        nombreCliente: '',
        direccionCliente: '',
        tipoRetiro: '',
        clienteDisposicionFinal: '',
        direccionDisposicionFinal: ''
      });
      setShowHoja(false);
      await loadAll();
    } catch (err) {
      setError(err.message || 'Error al crear hoja de ruta');
    } finally {
      setLoadingHoja(false);
    }
  };

  const handleDeleteHoja = async (id) => {
    setLoadingHoja(true);
    try {
      await deleteHojaRuta(id);
      await loadAll();
    } catch (err) {
      setError(err.message || 'Error al eliminar hoja');
    } finally {
      setLoadingHoja(false);
    }
  };

  const handleSaveConductor = async (e) => {
    e.preventDefault();
    setLoadingConductor(true);
    try {
      if (editingConductor) {
        await updateConductor(editingConductor, formConductor);
      } else {
        await createConductor(formConductor);
      }
      setFormConductor({ nombre: '', rut: '', licencia: '', acreditaciones: '' });
      setEditingConductor(null);
      await loadAll();
    } catch (err) {
      setError(err.message || 'Error al guardar conductor');
    } finally {
      setLoadingConductor(false);
    }
  };

  const handleEditConductor = (c) => {
    setEditingConductor(c.id);
    setFormConductor({
      nombre: c.nombre || '',
      rut: c.rut || '',
      licencia: c.licencia || '',
      acreditaciones: c.acreditaciones || ''
    });
    setShowConductores(true);
  };

  const handleDeleteConductor = async (id) => {
    setLoadingConductor(true);
    try {
      await deleteConductor(id);
      await loadAll();
    } catch (err) {
      setError(err.message || 'Error al eliminar conductor');
    } finally {
      setLoadingConductor(false);
    }
  };

  const handleSaveCamion = async (e) => {
    e.preventDefault();
    setLoadingCamion(true);
    try {
      if (editingCamion) {
        await updateCamion(editingCamion, formCamion);
      } else {
        await createCamion(formCamion);
      }
      setFormCamion({ patente: '', tipoCamion: '', vencimientoRevision: '' });
      setEditingCamion(null);
      await loadAll();
    } catch (err) {
      setError(err.message || 'Error al guardar camión');
    } finally {
      setLoadingCamion(false);
    }
  };

  const handleEditCamion = (c) => {
    setEditingCamion(c.id);
    setFormCamion({
      patente: c.patente || '',
      tipoCamion: c.tipoCamion || '',
      vencimientoRevision: c.vencimientoRevision || ''
    });
    setShowCamiones(true);
  };

  const handleDeleteCamion = async (id) => {
    setLoadingCamion(true);
    try {
      await deleteCamion(id);
      await loadAll();
    } catch (err) {
      setError(err.message || 'Error al eliminar camión');
    } finally {
      setLoadingCamion(false);
    }
  };

  return (
    <DashboardTemplate
      title="Panel Coordinador"
      subtitle="Gestiona hojas de ruta, conductores y camiones"
      actions={<AccentButton variant="soft" onClick={loadAll}>Refrescar</AccentButton>}
    >
      <div className="grid grid-3">
        <StatCard title="Hojas de ruta" value={rutasActivas} trendLabel="Total" />
        <StatCard title="Conductores" value={conductores.length} trendLabel="Registrados" tone="info" />
        <StatCard title="Órdenes en ruta" value={ordenesPendientes} trendLabel="Pendientes/En ruta" tone="warning" />
      </div>

      <div style={{ marginTop: 18 }} />
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="grid grid-2">
        <SurfaceCard>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h5 style={{ margin: 0 }}>Crear hoja de ruta</h5>
            <AccentButton variant="soft" onClick={() => setShowHoja((v) => !v)}>
              {showHoja ? 'Cerrar' : 'Nuevo'}
            </AccentButton>
          </div>
          {showHoja && (
            <form className="grid" style={{ gap: 10 }} onSubmit={handleCreateHoja}>
              <input className="form-control" placeholder="ID servicio" value={formHoja.idServicio} onChange={(e) => setFormHoja({ ...formHoja, idServicio: e.target.value })} required />
              <div className="grid grid-2" style={{ gap: 10 }}>
                <input className="form-control" placeholder="Conductor" value={formHoja.nombreConductor} onChange={(e) => setFormHoja({ ...formHoja, nombreConductor: e.target.value })} required />
                <input className="form-control" placeholder="Patente camión" value={formHoja.patenteCamion} onChange={(e) => setFormHoja({ ...formHoja, patenteCamion: e.target.value })} required />
              </div>
              <input className="form-control" placeholder="Tipo contenedor" value={formHoja.tipoContenedor} onChange={(e) => setFormHoja({ ...formHoja, tipoContenedor: e.target.value })} />
              <div className="grid grid-2" style={{ gap: 10 }}>
                <input className="form-control" placeholder="Nombre cliente" value={formHoja.nombreCliente} onChange={(e) => setFormHoja({ ...formHoja, nombreCliente: e.target.value })} required />
                <input className="form-control" placeholder="Dirección cliente" value={formHoja.direccionCliente} onChange={(e) => setFormHoja({ ...formHoja, direccionCliente: e.target.value })} required />
              </div>
              <div className="grid grid-2" style={{ gap: 10 }}>
                <input className="form-control" placeholder="Tipo retiro" value={formHoja.tipoRetiro} onChange={(e) => setFormHoja({ ...formHoja, tipoRetiro: e.target.value })} required />
              <input className="form-control" placeholder="Cliente disposición final" value={formHoja.clienteDisposicionFinal} onChange={(e) => setFormHoja({ ...formHoja, clienteDisposicionFinal: e.target.value })} />
            </div>
            <input className="form-control" placeholder="Dirección disposición final" value={formHoja.direccionDisposicionFinal} onChange={(e) => setFormHoja({ ...formHoja, direccionDisposicionFinal: e.target.value })} />
            <div style={{ textAlign: 'right' }}>
                <AccentButton type="submit" disabled={loadingHoja}>{loadingHoja ? 'Guardando...' : 'Guardar hoja'}</AccentButton>
            </div>
          </form>
        )}
      </SurfaceCard>

        <SurfaceCard>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h5 style={{ margin: 0 }}>Conductores y camiones</h5>
            <div className="d-flex gap-2">
              <AccentButton variant="soft" onClick={() => setShowConductores((v) => !v)}>
                {showConductores ? 'Ocultar choferes' : 'Choferes'}
              </AccentButton>
              <AccentButton variant="soft" onClick={() => setShowCamiones((v) => !v)}>
                {showCamiones ? 'Ocultar camiones' : 'Camiones'}
              </AccentButton>
            </div>
          </div>
          {showConductores && (
            <div>
              <form className="grid" style={{ gap: 8, marginBottom: 12 }} onSubmit={handleSaveConductor}>
                <div className="muted">{editingConductor ? 'Editar conductor' : 'Nuevo conductor'}</div>
                <div className="grid grid-2" style={{ gap: 8 }}>
                  <input className="form-control" placeholder="Nombre" value={formConductor.nombre} onChange={(e) => setFormConductor({ ...formConductor, nombre: e.target.value })} required />
                  <input className="form-control" placeholder="RUT" value={formConductor.rut} onChange={(e) => setFormConductor({ ...formConductor, rut: e.target.value })} required />
                </div>
                <div className="grid grid-2" style={{ gap: 8 }}>
                  <input className="form-control" placeholder="Licencia" value={formConductor.licencia} onChange={(e) => setFormConductor({ ...formConductor, licencia: e.target.value })} />
                  <input className="form-control" placeholder="Acreditaciones" value={formConductor.acreditaciones} onChange={(e) => setFormConductor({ ...formConductor, acreditaciones: e.target.value })} />
                </div>
                <div style={{ textAlign: 'right' }}>
                  <AccentButton type="submit" disabled={loadingConductor}>{loadingConductor ? 'Guardando...' : editingConductor ? 'Actualizar' : 'Crear conductor'}</AccentButton>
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
                    {conductores.map((c) => (
                      <tr key={c.id}>
                        <td>{c.id}</td>
                        <td>{c.nombre}</td>
                        <td>{c.rut}</td>
                        <td>{c.licencia}</td>
                        <td>{c.acreditaciones}</td>
                        <td className="text-end d-flex gap-2 justify-content-end">
                          <button className="btn btn-outline-primary btn-sm" type="button" onClick={() => handleEditConductor(c)} disabled={loadingConductor}>Editar</button>
                          <button className="btn btn-outline-danger btn-sm" type="button" onClick={() => handleDeleteConductor(c.id)} disabled={loadingConductor}>Eliminar</button>
                        </td>
                      </tr>
                    ))}
                    {conductores.length === 0 && <tr><td colSpan={6} className="text-center text-muted">Sin conductores</td></tr>}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {showCamiones && (
            <div>
              <form className="grid" style={{ gap: 8, marginBottom: 12 }} onSubmit={handleSaveCamion}>
                <div className="muted">{editingCamion ? 'Editar camión' : 'Nuevo camión'}</div>
                <div className="grid grid-3" style={{ gap: 8 }}>
                  <input className="form-control" placeholder="Patente" value={formCamion.patente} onChange={(e) => setFormCamion({ ...formCamion, patente: e.target.value })} required />
                  <input className="form-control" placeholder="Tipo" value={formCamion.tipoCamion} onChange={(e) => setFormCamion({ ...formCamion, tipoCamion: e.target.value })} />
                  <input className="form-control" type="date" placeholder="Venc. revisión" value={formCamion.vencimientoRevision || ''} onChange={(e) => setFormCamion({ ...formCamion, vencimientoRevision: e.target.value })} />
                </div>
                <div style={{ textAlign: 'right' }}>
                  <AccentButton type="submit" disabled={loadingCamion}>{loadingCamion ? 'Guardando...' : editingCamion ? 'Actualizar' : 'Crear camión'}</AccentButton>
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
                    {camiones.map((c) => (
                      <tr key={c.id}>
                        <td>{c.id}</td>
                        <td>{c.patente}</td>
                        <td>{c.tipoCamion}</td>
                        <td>
                          <div className="d-flex flex-column">
                            <span>{c.vencimientoRevision || '—'}</span>
                            {c.vencimientoRevision && (() => {
                              const estado = getVencimientoEstado(c.vencimientoRevision);
                              return (
                                <StatusPill tone={estado.tone}>
                                  {estado.label}
                                </StatusPill>
                              );
                            })()}
                          </div>
                        </td>
                        <td className="text-end d-flex gap-2 justify-content-end">
                          <button className="btn btn-outline-primary btn-sm" type="button" onClick={() => handleEditCamion(c)} disabled={loadingCamion}>Editar</button>
                          <button className="btn btn-outline-danger btn-sm" type="button" onClick={() => handleDeleteCamion(c.id)} disabled={loadingCamion}>Eliminar</button>
                        </td>
                      </tr>
                    ))}
                    {camiones.length === 0 && <tr><td colSpan={5} className="text-center text-muted">Sin camiones</td></tr>}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </SurfaceCard>
      </div>

      <div style={{ marginTop: 18 }} />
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
                    <button className="btn btn-outline-danger btn-sm" onClick={() => handleDeleteHoja(h.id)} disabled={loadingHoja}>Eliminar</button>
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
    </DashboardTemplate>
  );
}

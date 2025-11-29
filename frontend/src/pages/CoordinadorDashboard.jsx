import { useEffect, useMemo, useState } from 'react';
import DashboardTemplate from '../ui/templates/DashboardTemplate';
import AccentButton from '../ui/atoms/AccentButton';
import SurfaceCard from '../ui/atoms/SurfaceCard';
import StatsOverview from './coordinador/StatsOverview';
import HojaForm from './coordinador/HojaForm';
import ConductoresPanel from './coordinador/ConductoresPanel';
import CamionesPanel from './coordinador/CamionesPanel';
import HojasTable from './coordinador/HojasTable';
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
    conductorId: '',
    camionId: '',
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
    id: null, nombre: '', rut: '', licencia: '', acreditaciones: ''
  });
  const [formCamion, setFormCamion] = useState({
    id: null, patente: '', tipoCamion: '', vencimientoRevision: ''
  });
  const [error, setError] = useState(null);
  const [loadingHoja, setLoadingHoja] = useState(false);
  const [loadingConductor, setLoadingConductor] = useState(false);
  const [loadingCamion, setLoadingCamion] = useState(false);

  const loadAll = async () => {
    try {
      const [os, cond, cam, hr] = await Promise.all([
        fetchOrdenes().catch(() => []),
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

  const resetHoja = () => setFormHoja({
    conductorId: '',
    camionId: '',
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
  const resetConductor = () => setFormConductor({ id: null, nombre: '', rut: '', licencia: '', acreditaciones: '' });
  const resetCamion = () => setFormCamion({ id: null, patente: '', tipoCamion: '', vencimientoRevision: '' });

  const handleCreateHoja = async (e) => {
    e.preventDefault();
    setLoadingHoja(true);
    try {
      const { conductorId, camionId, ...payload } = formHoja;
      await createHojaRuta(payload);
      resetHoja();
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
        await updateConductor(editingConductor, {
          nombre: formConductor.nombre,
          rut: formConductor.rut,
          licencia: formConductor.licencia,
          acreditaciones: formConductor.acreditaciones
        });
      } else {
        await createConductor(formConductor);
      }
      resetConductor();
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
      id: c.id,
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
        await updateCamion(editingCamion, {
          patente: formCamion.patente,
          tipoCamion: formCamion.tipoCamion,
          vencimientoRevision: formCamion.vencimientoRevision
        });
      } else {
        await createCamion(formCamion);
      }
      resetCamion();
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
      id: c.id,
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
      <StatsOverview rutasActivas={rutasActivas} conductores={conductores.length} ordenesPendientes={ordenesPendientes} />

      <div style={{ marginTop: 18 }} />
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="grid grid-2">
        <HojaForm
          show={showHoja}
          toggle={() => setShowHoja((v) => !v)}
          form={formHoja}
          onChange={setFormHoja}
          onSubmit={handleCreateHoja}
          loading={loadingHoja}
          ordenes={ordenes}
          conductores={conductores}
          camiones={camiones}
          onSelectOrden={(id) => {
            const orden = ordenes.find((o) => String(o.id) === String(id));
            setFormHoja((prev) => ({
              ...prev,
              idServicio: id || '',
              nombreCliente: orden?.cliente?.nombre || prev.nombreCliente,
              direccionCliente: orden?.direccionRetiro || prev.direccionCliente,
              tipoRetiro: orden?.tipoRetiro || prev.tipoRetiro,
              clienteDisposicionFinal: orden?.clienteDisposicion || prev.clienteDisposicionFinal,
              direccionDisposicionFinal: orden?.direccionDisposicion || prev.direccionDisposicionFinal
            }));
          }}
          onSelectConductor={(id) => {
            const c = conductores.find((con) => String(con.id) === String(id));
            setFormHoja((prev) => ({
              ...prev,
              conductorId: id || '',
              nombreConductor: c?.nombre || ''
            }));
          }}
          onSelectCamion={(id) => {
            const c = camiones.find((cam) => String(cam.id) === String(id));
            setFormHoja((prev) => ({
              ...prev,
              camionId: id || '',
              patenteCamion: c?.patente || '',
              tipoContenedor: prev.tipoContenedor
            }));
          }}
        />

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

          <ConductoresPanel
            show={showConductores}
            toggle={() => setShowConductores((v) => !v)}
            form={formConductor}
            onChange={setFormConductor}
            onSubmit={handleSaveConductor}
            list={conductores}
            onEdit={handleEditConductor}
            onDelete={handleDeleteConductor}
            loading={loadingConductor}
          />

          <div style={{ marginTop: 18 }} />

          <CamionesPanel
            show={showCamiones}
            toggle={() => setShowCamiones((v) => !v)}
            form={formCamion}
            onChange={setFormCamion}
            onSubmit={handleSaveCamion}
            list={camiones}
            onEdit={handleEditCamion}
            onDelete={handleDeleteCamion}
            loading={loadingCamion}
          />
        </SurfaceCard>
      </div>

      <div style={{ marginTop: 18 }} />
      <HojasTable hojas={hojas} onDelete={handleDeleteHoja} loading={loadingHoja} />
    </DashboardTemplate>
  );
}

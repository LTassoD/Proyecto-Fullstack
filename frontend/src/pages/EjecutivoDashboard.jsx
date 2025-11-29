import { useEffect, useMemo, useState } from 'react';
import DashboardTemplate from '../ui/templates/DashboardTemplate';
import AccentButton from '../ui/atoms/AccentButton';
import StatsRow from './ejecutivo/StatsRow';
import OrdenForm from './ejecutivo/OrdenForm';
import ClienteForm from './ejecutivo/ClienteForm';
import OrdenesTable from './ejecutivo/OrdenesTable';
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
  const [loadingOrden, setLoadingOrden] = useState(false);
  const [loadingCliente, setLoadingCliente] = useState(false);
  const [showCrearOrden, setShowCrearOrden] = useState(false);
  const [showCrearCliente, setShowCrearCliente] = useState(false);
  const [error, setError] = useState(null);

  const load = async () => {
    try {
      const [dataOrdenes, dataClientes] = await Promise.all([fetchOrdenes(), fetchClientes()]);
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
    const numeric = ordenes.map((p) => Number(String(p.id).replace(/\D/g, ''))).filter((n) => !Number.isNaN(n));
    const max = numeric.length ? Math.max(...numeric) : 0;
    return max + 1;
  }, [ordenes]);

  const handleCreateOrden = async (e) => {
    e.preventDefault();
    setLoadingOrden(true);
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
      setLoadingOrden(false);
    }
  };

  const handleCreateCliente = async (e) => {
    e.preventDefault();
    setLoadingCliente(true);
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
      setLoadingCliente(false);
    }
  };

  const handleEstadoChange = async (id, estado) => {
    await updateOrdenEstado(id, estado);
    await load();
  };

  return (
    <DashboardTemplate
      title="Panel Ejecutivo"
      subtitle="Crear órdenes de servicio, registrar clientes y monitorear estado"
      actions={<AccentButton onClick={load} variant="soft">Refrescar</AccentButton>}
    >
      <StatsRow ordenes={ordenes} clientes={clientes} />

      <div style={{ marginTop: 18 }} />
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="grid grid-2">
        <OrdenForm
          show={showCrearOrden}
          toggle={() => setShowCrearOrden((v) => !v)}
          form={formOrden}
          onChange={setFormOrden}
          onSubmit={handleCreateOrden}
          clientes={clientes}
          nextId={nextId}
          loading={loadingOrden}
        />

        <ClienteForm
          show={showCrearCliente}
          toggle={() => setShowCrearCliente((v) => !v)}
          form={formCliente}
          onChange={setFormCliente}
          onSubmit={handleCreateCliente}
          loading={loadingCliente}
        />
      </div>

      <div style={{ marginTop: 18 }} />
      <OrdenesTable ordenes={ordenes} onEstadoChange={handleEstadoChange} />
    </DashboardTemplate>
  );
}

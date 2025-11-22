import { useEffect, useState } from 'react';
import SurfaceCard from '../ui/atoms/SurfaceCard';
import StatCard from '../ui/molecules/StatCard';
import AccentButton from '../ui/atoms/AccentButton';
import { createProducto, deleteProducto, fetchProductos } from '../services/api';

export default function ProductosPage() {
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState({ nombre: '', descripcion: '', precio: '' });

  const load = async () => {
    const data = await fetchProductos();
    setProductos(data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createProducto({ ...form, precio: Number(form.precio) });
    setForm({ nombre: '', descripcion: '', precio: '' });
    await load();
  };

  const handleDelete = async (id) => {
    await deleteProducto(id);
    await load();
  };

  const total = productos.reduce((acc, p) => acc + Number(p.precio || 0), 0);

  return (
    <div className="page">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 style={{ margin: 0 }}>Catálogo de productos</h2>
          <p className="text-muted mb-0">Basado en AdminMaterialesScreen · sólo superadmin</p>
        </div>
        <AccentButton variant="soft" onClick={load}>
          Refrescar
        </AccentButton>
      </div>

      <div className="grid grid-2 mb-3">
        <StatCard title="Productos" value={productos.length || 0} trendLabel="Disponibles" />
        <StatCard title="Valor total" value={`$${total}`} trendLabel="Precio de referencia" tone="warning" />
      </div>

      <SurfaceCard>
        <h5 style={{ marginBottom: 12 }}>Nuevo producto</h5>
        <form onSubmit={handleSubmit} className="row g-2">
          <div className="col-md-4">
            <input
              className="form-control"
              placeholder="Nombre"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              required
            />
          </div>
          <div className="col-md-4">
            <input
              className="form-control"
              placeholder="Descripción"
              value={form.descripcion}
              onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
              required
            />
          </div>
          <div className="col-md-2">
            <input
              className="form-control"
              type="number"
              step="0.01"
              placeholder="Precio"
              value={form.precio}
              onChange={(e) => setForm({ ...form, precio: e.target.value })}
              required
            />
          </div>
          <div className="col-md-2">
            <AccentButton className="w-100" type="submit">
              Guardar
            </AccentButton>
          </div>
        </form>
      </SurfaceCard>

      <div className="mt-3" />
      <SurfaceCard>
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Descripción</th>
                <th>Precio</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {productos.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.nombre}</td>
                  <td>{p.descripcion}</td>
                  <td>{p.precio}</td>
                  <td className="text-end">
                    <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(p.id)}>
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
              {productos.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center text-muted">
                    Sin productos todavía.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </SurfaceCard>
    </div>
  );
}

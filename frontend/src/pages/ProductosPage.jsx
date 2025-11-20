import { useEffect, useState } from 'react';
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

  return (
    <div className="page container">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Productos</h2>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Nuevo producto</h5>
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
              <button className="btn btn-primary w-100" type="submit">
                Guardar
              </button>
            </div>
          </form>
        </div>
      </div>

      <table className="table table-striped">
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
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

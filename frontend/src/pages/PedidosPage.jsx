import { useEffect, useState } from 'react';
import { fetchPedidos } from '../services/api';

export default function PedidosPage() {
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    fetchPedidos().then(setPedidos);
  }, []);

  return (
    <div className="page container">
      <h2>Pedidos</h2>
      <table className="table table-hover mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Cliente</th>
            <th>Total</th>
            <th>Fecha</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {pedidos.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.clienteNombre}</td>
              <td>${p.total}</td>
              <td>{p.fecha}</td>
              <td>{p.estado}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

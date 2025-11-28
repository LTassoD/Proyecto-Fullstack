import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

export const api = axios.create({
  baseURL: API_BASE_URL
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      'Error en la solicitud';
    return Promise.reject(new Error(message));
  }
);

export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
    localStorage.setItem('token', token);
  } else {
    delete api.defaults.headers.common.Authorization;
    localStorage.removeItem('token');
  }
}

export async function loginApi(credentials) {
  const { data } = await api.post('/auth/login', credentials);
  return data;
}

export async function registerApi(payload) {
  const { appRole, ...rest } = payload;
  const role = appRole ? appRole.toUpperCase() : undefined;
  const { data } = await api.post('/auth/register', { ...rest, role, admin: appRole === 'superadmin' });
  return data;
}

export async function meApi() {
  const { data } = await api.get('/auth/me');
  return data;
}

// Productos
export async function fetchProductos() {
  const { data } = await api.get('/productos');
  return data;
}
export async function createProducto(body) {
  const { data } = await api.post('/productos', body);
  return data;
}
export async function updateProducto(id, body) {
  const { data } = await api.put(`/productos/${id}`, body);
  return data;
}
export async function deleteProducto(id) {
  await api.delete(`/productos/${id}`);
}

// Clientes
export async function fetchClientes() {
  const { data } = await api.get('/clientes');
  return data;
}
export async function createCliente(body) {
  const { data } = await api.post('/clientes', body);
  return data;
}
export async function updateCliente(id, body) {
  const { data } = await api.put(`/clientes/${id}`, body);
  return data;
}
export async function deleteCliente(id) {
  await api.delete(`/clientes/${id}`);
}

// Órdenes de servicio
export async function fetchOrdenes(estado) {
  const { data } = await api.get(`/ordenes${estado ? `?estado=${estado}` : ''}`);
  return data;
}
export async function createOrden(body, clienteId) {
  const qs = clienteId ? `?clienteId=${clienteId}` : '';
  const { data } = await api.post(`/ordenes${qs}`, body);
  return data;
}
export async function updateOrdenEstado(id, estado) {
  const { data } = await api.put(`/ordenes/${id}/estado?estado=${estado}`);
  return data;
}
export async function deleteOrden(id) {
  await api.delete(`/ordenes/${id}`);
}

// Conductores
export async function fetchConductores() {
  const { data } = await api.get('/conductores');
  return data;
}
export async function createConductor(body) {
  const { data } = await api.post('/conductores', body);
  return data;
}
export async function updateConductor(id, body) {
  const { data } = await api.put(`/conductores/${id}`, body);
  return data;
}
export async function deleteConductor(id) {
  await api.delete(`/conductores/${id}`);
}

// Camiones
export async function fetchCamiones() {
  const { data } = await api.get('/camiones');
  return data;
}
export async function createCamion(body) {
  const { data } = await api.post('/camiones', body);
  return data;
}
export async function updateCamion(id, body) {
  const { data } = await api.put(`/camiones/${id}`, body);
  return data;
}
export async function deleteCamion(id) {
  await api.delete(`/camiones/${id}`);
}

// Hojas de ruta
export async function fetchHojasRuta() {
  const { data } = await api.get('/hojas-ruta');
  return data;
}
export async function createHojaRuta(body) {
  const { data } = await api.post('/hojas-ruta', body);
  return data;
}
export async function updateHojaRuta(id, body) {
  const { data } = await api.put(`/hojas-ruta/${id}`, body);
  return data;
}
export async function deleteHojaRuta(id) {
  await api.delete(`/hojas-ruta/${id}`);
}

// Pedidos (legacy)
export async function fetchPedidos() {
  const { data } = await api.get('/pedidos');
  return data;
}
export async function createPedido(body) {
  const { data } = await api.post('/pedidos', body);
  return data;
}
export async function updatePedido(id, body) {
  const { data } = await api.put(`/pedidos/${id}`, body);
  return data;
}
export async function updatePedidoEstado(id, estado) {
  const { data } = await api.patch(`/pedidos/${id}/estado?estado=${estado}`);
  return data;
}
export async function deletePedido(id) {
  await api.delete(`/pedidos/${id}`);
}

import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

export const api = axios.create({
  baseURL: API_BASE_URL
});

export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
}

export async function loginApi(credentials) {
  const { data } = await api.post('/auth/login', credentials);
  return data;
}

export async function registerApi(payload) {
  const { appRole, ...rest } = payload;
  const role = appRole ? appRole.toUpperCase() : undefined;
  const { data } = await api.post('/auth/register', { ...rest, role });
  return data;
}

export async function fetchProductos() {
  const { data } = await api.get('/productos');
  return data;
}

export async function fetchPedidos() {
  const { data } = await api.get('/pedidos');
  return data;
}

export async function createPedido(body) {
  const { data } = await api.post('/pedidos', body);
  return data;
}

export async function createProducto(body) {
  const { data } = await api.post('/productos', body);
  return data;
}

export async function deleteProducto(id) {
  await api.delete(`/productos/${id}`);
}

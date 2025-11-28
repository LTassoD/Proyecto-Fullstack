export const initialRoutes = [
  { codigo: 'CR-09', nombre: 'La Cisterna · San Ramón', paradas: 6, distancia: 18, estado: 'Pendiente', chofer: '—', camion: 'Sin asignar', ordenes: [], trucks: [] },
  { codigo: 'CR-14', nombre: 'Puente Alto · La Florida', paradas: 10, distancia: 28, estado: 'Pendiente', chofer: '—', camion: 'Sin asignar', ordenes: [], trucks: [] },
];

export const initialDrivers = [
  { id: 'drv-1', nombre: 'Andrea Cifuentes', rut: '11.111.111-1', telefono: '+56 9 1234 5678', licencia: 'A4', acreditaciones: 'Residuos peligrosos' },
  { id: 'drv-2', nombre: 'Felipe Ramos', rut: '22.222.222-2', telefono: '+56 9 2233 4455', licencia: 'A5', acreditaciones: '' },
];

export const initialTrucks = [
  { id: 'trk-1', patente: 'XY-2231', marca: 'Volvo', modelo: 'FE', tipo: 'Compactador', revision: '2025-12-01' },
  { id: 'trk-2', patente: 'KL-9011', marca: 'Mercedes', modelo: 'Atego', tipo: 'Tolva', revision: '2025-10-15' },
];

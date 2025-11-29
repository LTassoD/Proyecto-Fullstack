export const getVencimientoEstado = (fecha) => {
  if (!fecha) return { label: 'Sin fecha', tone: 'muted' };
  const hoy = new Date();
  const vencimiento = new Date(fecha);
  if (Number.isNaN(vencimiento.getTime())) return { label: 'Fecha inválida', tone: 'muted' };
  const diffDias = Math.ceil((vencimiento.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDias < 0) return { label: 'Vencida', tone: 'danger' };
  if (diffDias <= 7) return { label: 'Próximo a vencer', tone: 'warning' };
  return { label: 'Vigente', tone: 'success' };
};

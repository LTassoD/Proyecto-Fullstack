export const formatDate = (value) => {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return new Intl.DateTimeFormat('es-CL').format(d);
};

export const revisionStatus = (value) => {
  if (!value) return { label: 'Sin fecha', tone: 'warning' };
  const today = new Date();
  const rev = new Date(value);
  if (Number.isNaN(rev.getTime())) return { label: value, tone: 'warning' };
  const diffDays = Math.floor((rev - today) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return { label: 'Vencido', tone: 'danger' };
  if (diffDays <= 7) return { label: 'Próx. a vencer', tone: 'warning' };
  return { label: 'Operativo', tone: 'success' };
};

export const generateTruckId = (patente, trucks) => {
  const p = (patente || '').trim();
  if (p.length >= 3) {
    const first = p[0].toUpperCase();
    const digits = p.match(/(\d{2})$/);
    if (digits && digits[1]) return `${first}${digits[1]}`;
  }
  return `TRK-${(trucks?.length || 0) + 1}`;
};

export const getTruckLabel = (trucks, id) => {
  const t = trucks.find((tr) => tr.id === id);
  if (!t) return id;
  return `${t.marca} ${t.modelo} · ${t.patente}`;
};

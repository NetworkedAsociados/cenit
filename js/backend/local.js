// Servidor propio de Cénit (Node + SQLite): sesión por cookie HttpOnly.
async function req(method, path, body, raw) {
  let r;
  try { r = await fetch(path, { method, credentials: 'same-origin', headers: raw ? raw.headers : body ? { 'Content-Type': 'application/json' } : {}, body: raw ? raw.body : body ? JSON.stringify(body) : undefined }); }
  catch { const e = new Error('Sin conexión con el servidor. Tus cambios quedan guardados en este dispositivo.'); e.network = true; throw e; }
  const data = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(data.error || 'Algo salió mal. Inténtalo de nuevo.'); e.status = r.status; throw e; }
  return data;
}
const post = (p, b) => req('POST', p, b || {});
export default {
  health: () => req('GET', '/api/health'),
  me: () => req('GET', '/api/me'),
  register: b => post('/api/register', b),
  login: b => post('/api/login', b),
  recover: b => post('/api/recover', b),
  logout: () => post('/api/logout'),
  sync: b => post('/api/sync', b),
  changePassword: b => post('/api/password', b),
  deleteAccount: b => post('/api/account/delete', b),
  upload: file => req('POST', '/api/files', null, { headers: { 'Content-Type': 'application/octet-stream', 'X-File-Name': encodeURIComponent(file.name) }, body: file }),
  removeFile: id => req('DELETE', `/api/files/${id}`),
  download: async f => { location.assign(`/api/files/${f.id}`); } // el servidor lo entrega siempre como descarga
};

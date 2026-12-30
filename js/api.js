// Una sola puerta hacia el servidor. El resto de la aplicación no sabe si detrás hay
// el servidor propio de Cénit o un proyecto de Supabase: lo decide /config.js.
import cfg from '../config.js';
import local from './backend/local.js';
import { create } from './backend/supabase.js';

const b = cfg.backend === 'supabase' ? create(cfg) : local;
export const mode = cfg.backend === 'supabase' ? 'supabase' : 'local';
// Otras herramientas de la misma casa que se ofrecen al abrir la aplicación (ver hub.json y docs/supabase.md).
export const hub = cfg.hub?.apps?.length ? cfg.hub : null;
export const { health, me, register, login, recover, logout, sync, changePassword, deleteAccount, upload, removeFile, download, fileBlob, checkPassword, retofit } = b;

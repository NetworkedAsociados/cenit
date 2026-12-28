// Pantalla de inicio compartida: la persona elige qué herramienta usar ahora.
// Cénit es una opción; las demás vienen de config.js (`hub`) y viven en su propia dirección, con sus propios datos.
import { h, icon, ICONS } from '../ui.js';

export default function hubView({ hub, onCenit }) {
  const card = (el, color, ic, name, desc) => { el.style.setProperty('--c', color); el.append(h('span.hub-ic', icon(ic, 28)), h('span.grow', h('b', name), h('span.d', desc)), h('span.go', icon('right', 20))); return el; };
  const mine = card(h('button.hub-app', { type: 'button', onclick: onCenit }), 'var(--sun)', 'sun', 'Cénit', 'Tu día, tus hábitos y tus metas en un solo lugar.');
  const others = (hub.apps || []).map(a => card(h('a.hub-app', { href: a.url, rel: 'noopener' }), a.color || 'var(--acc)', ICONS.includes(a.icon) ? a.icon : 'grid', a.name, a.desc || ''));
  setTimeout(() => mine.focus(), 30);
  return h('div.auth', h('div.hub', h('span.eyebrow', hub.title || 'Elige'), h('h1', '¿Qué quieres usar ahora?'), h('div.hub-apps', mine, others), hub.note && h('span.tiny', hub.note)));
}

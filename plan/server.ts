import type { Plan } from './index'

export const plan: Plan = {
  title: 'Server Node',
  status: 'later',
  updated: '2026-11-30',
  why: 'Después de la etapa de catálogos, que ovidio corra también en backend con Node.',
  agreed: [
    'Por ahora no preocuparse por el server.',
  ],
  proposed: [
    'Antes del server: resolver la caja del Button, que lleva un elemento del DOM. Los tipos del core ya no nombran al DOM (2026-11-27, ver catalog).',
    'Las identidades por TypePart (ver history) son las que sirven para guardar en el server: no dependen de un árbol armado en el cliente.',
  ],
  open: [
    'El medio para persistir: cookies, storage o backup en server.',
    'El script `dev:server` y el README apuntan a `src/server/main.ts`, que hoy no existe.',
  ],
  related: ['history', 'catalog'],
}

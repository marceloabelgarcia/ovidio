import { TypePart } from 'core/types'

/** Tipo hoja: una ruta de la URL. */
export const route = 'route'

/** El sustantivo de cada página es su ruta. */
export const demoRoute: TypePart = { name: '/', type: route }
export const httpRoute: TypePart = { name: '/http', type: route }
export const controlsRoute: TypePart = { name: '/controls', type: route }
export const cardRoute: TypePart = { name: '/card', type: route }
export const listRoute: TypePart = { name: '/list', type: route }
export const shopRoute: TypePart = { name: '/shop', type: route }
export const mathRoute: TypePart = { name: '/math', type: route }

/** Las rutas del demo: el sustantivo de la navegación. */
export const routes: TypePart = { name: 'routes', type: [demoRoute, httpRoute, controlsRoute, cardRoute, listRoute, shopRoute, mathRoute] }

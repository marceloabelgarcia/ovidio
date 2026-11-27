import { TypePart } from 'core/types'

/** Tipo hoja: una ruta de la URL. */
export const route = 'route'

/** El sustantivo de cada página es su ruta. */
export const demoRoute: TypePart = { name: '/', type: route }
export const httpRoute: TypePart = { name: '/http', type: route }

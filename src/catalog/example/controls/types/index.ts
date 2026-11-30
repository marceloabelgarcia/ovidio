import { TypePart } from 'core/types'

// Los tipos de hoja. `string` y `number` también están en los types del example de form: ¿van a un lugar común?
export const string = 'string'
export const number = 'number'
export const boolean = 'boolean'

/** Los tipos de contenido que acepta un Button. */
export const icon = 'icon'
export const label = 'label'

// El contenido de los buttons. Experimento: el `name` de cada parte es su texto visible.

export const cancel: TypePart = { name: 'Cancelar', type: label }

export const menu: TypePart = { name: 'menu', type: [{ name: '☰', type: icon }] }

export const save: TypePart = {
  name: 'save',
  type: [{ name: '💾', type: icon }, { name: 'Guardar', type: label }],
}

export const previous: TypePart = { name: 'previous', type: [{ name: '⏮', type: icon }] }
export const play: TypePart = { name: 'play', type: [{ name: '⏯', type: icon }] }
export const next: TypePart = { name: 'next', type: [{ name: '⏭', type: icon }] }

// Lo que captan los controls: un valor por parte.

export const title: TypePart = { name: 'title', type: string }
export const volume: TypePart = { name: 'volume', type: number }
export const muted: TypePart = { name: 'muted', type: boolean }

export const track: TypePart = { name: 'track', type: [title, volume, muted] }

/** Un button con una parte que no acepta (un número): no la pinta y avisa. */
export const rated: TypePart = { name: 'rated', type: [{ name: '★', type: icon }, volume] }

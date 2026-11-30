import { TypePart } from 'core/types'

/** El tipo de contenido que aceptan Label y Button: un rótulo. */
export const label = 'label'

// Los textos de la card. Experimento: el `name` de cada parte es su texto visible.

export const title: TypePart = { name: 'Card Title', type: label }

export const text: TypePart = {
  name: 'A card component has a figure, a body part, and inside body there are title and actions parts',
  type: label,
}

export const buy: TypePart = { name: 'Buy Now', type: label }

// 2 y 3 · La misma card desde su sustantivo: cada parte dice con su type qué zona es.
// La demo 2 lo lee zona por zona; la 3 se lo da al Fieldset.

/** Los tipos de hoja de las zonas de una card. */
export const titleType = 'title'
export const textType = 'text'

/**
 * El sustantivo de la card: sus partes son sus zonas. `actions` es compuesta: su type es la
 * lista de sus hijos, así que TypePart no le puede dar un tipo de zona; la card la reconoce por su name.
 */
export const product: TypePart = {
  name: 'product',
  type: [
    { name: title.name, type: titleType },
    { name: text.name, type: textType },
    { name: 'actions', type: [buy] },
  ],
}

import { TypePart } from 'core/types'

/** El tipo de hoja de un rótulo: lo que muestran Label y Button. */
export const label = 'label'

// Los textos de la card. Experimento: el `name` de cada parte es su texto visible.

export const title: TypePart = { name: 'Card Title', type: label }

export const text: TypePart = {
  name: 'A card component has a figure, a body part, and inside body there are title and actions parts',
  type: label,
}

export const buy: TypePart = { name: 'Buy Now', type: label }

 
import { Port } from 'core/types'
import { Breakdown } from 'core/breakdown'
import { noun } from 'core/resource'
import { Label } from 'catalog/html/ui/label'
import { Container } from 'catalog/html/ux/container/container'
import { Widget } from 'core/widget'
import { Panel } from 'catalog/html/ux/container/panel/container'
import type { TypePart } from 'core/types'





/** El tipo de hoja de un rótulo: lo que muestran Label y Button. */
export const label = 'label'

// Los textos de la card. Experimento: el `name` de cada parte es su texto visible.

export const title: TypePart = { name: 'Card Title', type: label }

export const text: TypePart = {
  name: 'A card component has a figure, a body part, and inside body there are title and actions parts',
  type: label,
}

export const buy: TypePart = { name: 'Buy Now', type: label }







const div: TypePart = {
  name: 'div',
  type: 'div'
}

const h2: TypePart = {
  name: 'h2',
  type: 'h2'
}


const element: TypePart = {
  name: 'element',
  type: [
    div, 
    h2
  ]
}


const cardActions: TypePart = {
  name: 'card-actions',
  type: []
}

const cardTitle: TypePart = {
  name: 'card-title',
  type: []
}

const cardBody: TypePart = {
  name: 'card-body',
  type: []
}

const card: TypePart = {
  name: 'card',
  type: [
    cardBody,
    cardTitle,
    cardActions
  ]
}
const className: TypePart = {
  name: 'class',
  type: [
    card,
  ]
}
const tag: TypePart = {
  name: 'tag',
  type: [
    element,
    className
  ]
}



export const cardShape: TypePart = {
  name: 'div card bg-base-100 w-96 shadow-sm',
  type: [
    {
      name: 'div card-body',
      type: [
        { name: 'h2 card-title', type: [{ name: title.name, type: label }] },
        { name: 'p', type: [{ name: text.name, type: label }] },
        {
          name: 'div card-actions justify-end',
          type: [{ name: 'button btn btn-primary', type: [{ name: buy.name, type: label }] }],
        },
      ],
    },
  ],
}

export class Shape extends Breakdown {
  static leaf = Label

  constructor(port: Port = {}) {

    console.log(port)
    const [tag, ...classes] = (noun(port)?.name ?? '')
 
    super(port, new Container((tag || 'div') as keyof HTMLElementTagNameMap, classes, port))
  }
}



export class DemoWithShape extends Widget {
  constructor(port: Port = {}) {
    super(new Panel('2 · Con Breakdown y la forma en el TypePart', 'flex flex-col items-start gap-2 p-3 border border-amber-500', port),
      [
        { child: Shape, port: { input: cardShape } },
      ],
      port)
  }
}

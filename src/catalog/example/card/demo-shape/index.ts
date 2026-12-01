import { Port } from 'core/types'
import { Breakdown } from 'core/breakdown'
import { noun } from 'core/resource'
import { Label } from 'catalog/html/ui/label'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { Widget } from 'core/widget'
import { Panel } from 'catalog/html/ux/container/panel/container'
import type { TypePart } from 'core/types'


export const label = 'label'


// cómo se ve cada caja: su shape, con su element y su class
const cardShape: TypePart = {
  name: 'shape', 
  type: [
    { name: 'element', type: 'div' },
    { name: 'class', type: 'card bg-base-100 w-96 shadow-sm' },
  ]
}
const bodyShape: TypePart = {
  name: 'shape', 
  type: [
    { name: 'element', type: 'div' },
    { name: 'class', type: 'card-body' },
  ]
}
const titleShape: TypePart = {
  name: 'shape', 
  type: [
    { name: 'element', type: 'h2' },
    { name: 'class', type: 'card-title' },
  ]
}
const textShape: TypePart = {
  name: 'shape', 
  type: [
    { name: 'element', type: 'p' },
    { name: 'class', type: '' },
  ]
}
const actionsShape: TypePart = {
  name: 'shape', 
  type: [
    { name: 'element', type: 'div' },
    { name: 'class', type: 'card-actions justify-end' },
  ]
}
const buyShape: TypePart = {
  name: 'shape', 
  type: [
    { name: 'element', type: 'button' },
    { name: 'class', type: 'btn btn-primary' },
  ]
}

// data
const buttonPart: TypePart = { name: 'Buy Now', type: label }
 
const titlePart: TypePart = { name: 'Card Title', type: label }

const textPart: TypePart = { 
  name: 'A card component has a figure, a body part, and inside body there are title and actions parts', 
  type: label 
}



const actionsPart: TypePart = {
  name: 'buy', 
  type: [buyShape, buttonPart]
}

const cardBody: TypePart = {
  name: 'body',
  type: [
    bodyShape,
    { name: 'title', type: [titleShape, titlePart] },
    { name: 'text', type: [textShape, textPart] },
    { name: 'actions', type: [actionsShape, actionsPart] },
  ]
}

// lo que la card tiene: Breakdown lo recorre. Cada caja empieza por su shape
const card: TypePart = {
  name: 'card',
  type: [
    cardShape,
    cardBody
  ]
}

export class Shape extends Breakdown {
  static leaf = Label

  // la primera parte es la shape de su HtmlContainer; las demás, sus hijos
  constructor(port: Port = {}) {
    const part = noun(port)!
    const [shape, ...parts] = part.type as TypePart[]
    super({ ...port, input: { ...part, type: parts } }, new HtmlContainer(shape, port))
  }
}



export class DemoWithShape extends Widget {
  constructor(port: Port = {}) {
    super(new Panel('2 · Con Breakdown y la forma en el TypePart', 'flex flex-col items-start gap-2 p-3 border border-amber-500', port),
      [
        { child: Shape, port: { input: card } },
      ],
      port)
  }
}

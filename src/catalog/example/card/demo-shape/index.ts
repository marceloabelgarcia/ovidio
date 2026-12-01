import { Port } from 'core/types'
import { Breakdown } from 'core/breakdown'
import { noun } from 'core/resource'
import { Label } from 'catalog/html/ui/label'
import { Container } from 'catalog/html/ux/container/container'
import { Widget } from 'core/widget'
import { Panel } from 'catalog/html/ux/container/panel/container'
import type { TypePart } from 'core/types'




 
export const label = 'label'
 

export const title: TypePart = { name: 'Card Title', type: label }

export const text: TypePart = {
  name: 'A card component has a figure, a body part, and inside body there are title and actions parts',
  type: label,
}

export const buy: TypePart = { name: 'Buy Now', type: label }







// lo que la card tiene: Breakdown lo recorre
const card: TypePart = { name: 'card', type: [
  { name: 'body', type: [
    { name: 'title', type: [{ name: title.name, type: label }] },
    { name: 'text', type: [{ name: text.name, type: label }] },
    { name: 'actions', type: [{ name: 'buy', type: [{ name: buy.name, type: label }] }] },
  ] },
] }

// cómo se ve cada parte, por nombre: su element y su class
const tags: Record<string, { element: keyof HTMLElementTagNameMap; class: string }> = {
  card: { element: 'div', class: 'card bg-base-100 w-96 shadow-sm' },
  body: { element: 'div', class: 'card-body' },
  title: { element: 'h2', class: 'card-title' },
  text: { element: 'p', class: '' },
  actions: { element: 'div', class: 'card-actions justify-end' },
  buy: { element: 'button', class: 'btn btn-primary' },
}

export class Shape extends Breakdown {
  static leaf = Label

  constructor(port: Port = {}) {
    const t = tags[noun(port)?.name ?? '']
    super(port, new Container({ name: 'shape', type: [
      { name: 'element', type: t?.element ?? 'div' },
      { name: 'class', type: t?.class ?? '' },
    ] }, port))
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

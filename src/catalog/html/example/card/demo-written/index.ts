import { Port, TypePart } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import { Button } from 'catalog/html/widget/button'
import { Label } from 'catalog/html/widget/label'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { Panel } from 'catalog/html/containers/panel'

const titleShape: TypePart = { name: 'h2', type: [
  { name: 'class', type: 'card-title' },
] }
const textShape: TypePart = { name: 'p', type: [
  { name: 'class', type: '' },
] }
const actionsShape: TypePart = { name: 'div', type: [
  { name: 'class', type: 'card-actions justify-end' },
] }
const bodyShape: TypePart = { name: 'div', type: [
  { name: 'class', type: 'card-body' },
] }
const cardShape: TypePart = { name: 'div', type: [
  { name: 'class', type: 'card bg-base-100 w-96 shadow-sm' },
] }

const parts = (part?: TypePart): TypePart[] =>
  !part ? [] : Array.isArray(part.type) ? part.type : [part]

// 1 · Escrita: cada zona y su contenido están en la receta. Cada elemento es un nivel: un widget
// cuyo lugar es un HtmlContainer con su etiqueta y su clase.

/** <h2 class="card-title">: el título. */
class CardTitle extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [titleShape] }, port), parts(noun(port)).map((p) => ({ child: Label, port: { input: p } })), port)
  }
}

/** <p>: el texto. */
class CardText extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [textShape] }, port), parts(noun(port)).map((p) => ({ child: Label, port: { input: p } })), port)
  }
}

/** <div class="card-actions">: las acciones, a la derecha. */
class CardActions extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [actionsShape] }, port), parts(noun(port)).map((p) => ({ child: Button, port: { input: p } })), port)
  }
}

/** <div class="card-body">: el título, el texto y las acciones. */
class CardBody extends Widget {
  constructor(port: Port = {}) {
    const [title, text, actions] = parts(noun(port))
    super(new HtmlContainer({ name: 'element', type: [bodyShape] }, port), [
      { child: CardTitle, port: { input: title } },
      { child: CardText, port: { input: text } },
      { child: CardActions, port: { input: actions } },
    ], port)
  }
}



export class Card extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [cardShape] }, port), [{ child: CardBody, port: { input: noun(port) } }], port)
  }
}



export class DemoWritten extends Widget {
  constructor(port: Port = {}) {
    super(new Panel('1 · Escrita: por posición', 'flex flex-col items-start gap-2 p-3 border border-amber-500', port),
      [
        { child: Card, port: { input: noun(port) } }
      ],
      port)
  }
}
import { Port, TypePart } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import { Button } from 'catalog/html/ui/button'
import { Label } from 'catalog/html/ui/label'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { Panel } from 'catalog/html/ux/container/panel/container'

const parts = (part?: TypePart): TypePart[] =>
  !part ? [] : Array.isArray(part.type) ? part.type : [part]

// 1 · Escrita: cada zona y su contenido están en la receta. Cada elemento es un nivel: un widget
// cuyo lugar es un HtmlContainer con su etiqueta y su clase.

/** <h2 class="card-title">: el título. */
class CardTitle extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'h2', type: [
      { name: 'class', type: 'card-title' },
    ] }, port), parts(noun(port)).map((p) => ({ child: Label, port: { input: p } })), port)
  }
}

/** <p>: el texto. */
class CardText extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'p', type: [
      { name: 'class', type: '' },
    ] }, port), parts(noun(port)).map((p) => ({ child: Label, port: { input: p } })), port)
  }
}

/** <div class="card-actions">: las acciones, a la derecha. */
class CardActions extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'div', type: [
      { name: 'class', type: 'card-actions justify-end' },
    ] }, port), parts(noun(port)).map((p) => ({ child: Button, port: { input: p } })), port)
  }
}

/** <div class="card-body">: el título, el texto y las acciones. */
class CardBody extends Widget {
  constructor(port: Port = {}) {
    const [title, text, actions] = parts(noun(port))
    super(new HtmlContainer({ name: 'div', type: [
      { name: 'class', type: 'card-body' },
    ] }, port), [
      { child: CardTitle, port: { input: title } },
      { child: CardText, port: { input: text } },
      { child: CardActions, port: { input: actions } },
    ], port)
  }
}



export class Card extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'div', type: [
      { name: 'class', type: 'card bg-base-100 w-96 shadow-sm' },
    ] }, port), [{ child: CardBody, port: { input: noun(port) } }], port)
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
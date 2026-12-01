import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { Button } from 'catalog/html/ui/button'
import { Label } from 'catalog/html/ui/label'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { Panel } from 'catalog/html/ux/container/panel/container'
import { buy, text, title } from '../types'


// 1 · Escrita: cada zona y su contenido están en la receta. Cada elemento es un nivel: un widget
// cuyo lugar es un HtmlContainer con su etiqueta y su clase.

/** <h2 class="card-title">: el título. */
class CardTitle extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'shape', type: [
      { name: 'element', type: 'h2' },
      { name: 'class', type: 'card-title' },
    ] }, port), [{ child: Label, port: { input: title } }], port)
  }
}

/** <p>: el texto. */
class CardText extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'shape', type: [
      { name: 'element', type: 'p' },
      { name: 'class', type: '' },
    ] }, port), [{ child: Label, port: { input: text } }], port)
  }
}

/** <div class="card-actions">: las acciones, a la derecha. */
class CardActions extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'shape', type: [
      { name: 'element', type: 'div' },
      { name: 'class', type: 'card-actions justify-end' },
    ] }, port), [{ child: Button, port: { input: buy } }], port)
  }
}

/** <div class="card-body">: el título, el texto y las acciones. */
class CardBody extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'shape', type: [
      { name: 'element', type: 'div' },
      { name: 'class', type: 'card-body' },
    ] }, port), [
      { child: CardTitle, port: {} },
      { child: CardText, port: {} },
      { child: CardActions, port: {} },
    ], port)
  }
}



export class Card extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'shape', type: [
      { name: 'element', type: 'div' },
      { name: 'class', type: 'card bg-base-100 w-96 shadow-sm' },
    ] }, port), [{ child: CardBody, port: {} }], port)
  }
}



export class DemoWritten extends Widget {
  constructor(port: Port = {}) {
    super(new Panel('1 · Escrita: todo en la receta', 'flex flex-col items-start gap-2 p-3 border border-amber-500', port),
      [
        { child: Card, port: {} }
      ],
      port)
  }
}
import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { Button } from 'catalog/html/ui/button'
import { Label } from 'catalog/html/ui/label'
import { Container } from 'catalog/html/ux/container/container'
import { buy, text, title } from '../types'

import { Breakdown } from 'core/breakdown'
import { FieldsetContainer } from '~/catalog/html/ux/form/fieldset/container'
import { Input } from '~/catalog/html/ui/input'


// 1 · Escrita: cada zona y su contenido están en la receta. Cada elemento es un nivel: un widget
// cuyo lugar es un Container con su etiqueta y su clase.

/** <h2 class="card-title">: el título. */
class CardTitle extends Widget {
  constructor(port: Port = {}) {
    super(new Container('h2', 'card-title', port), [{ child: Label, port: { input: title } }], port)
  }
}

/** <p>: el texto. */
class CardText extends Widget {
  constructor(port: Port = {}) {
    super(new Container('p', '', port), [{ child: Label, port: { input: text } }], port)
  }
}

/** <div class="card-actions">: las acciones, a la derecha. */
class CardActions extends Widget {
  constructor(port: Port = {}) {
    super(new Container('div', 'card-actions justify-end', port), [{ child: Button, port: { input: buy } }], port)
  }
}

/** <div class="card-body">: el título, el texto y las acciones. */
class CardBody extends Widget {
  constructor(port: Port = {}) {
    super(new Container('div', 'card-body', port), [
      { child: CardTitle, port: {} },
      { child: CardText, port: {} },
      { child: CardActions, port: {} },
    ], port)
  }
}






class CardPart extends Widget {
  constructor(port: Port = {}) {
    super(new Container('h2', 'card-title', port), [
      { child: Label, port: { input: title } }
    ], port)
  }
}


class CardPartBreakdown extends Breakdown {
  static place = Container
  static leaf = CardPart
}



/** <div class="card">: la caja. */
export class Card extends Widget {
  constructor(port: Port = {}) {
    super(new Container('div', 'card bg-base-100 w-96 shadow-sm', port), [{ child: CardBody, port: {} }], port)
  }
}


export class CardFieldset extends Widget {
  constructor(port: Port = {}) {
    super(new Container('div', 'card bg-base-100 w-96 shadow-sm', port), [{ child: CardPartBreakdown, port: {} }], port)
  }
}


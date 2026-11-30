import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { Container } from 'catalog/html/ux/container/container'
import { Panel } from 'catalog/html/ux/container/panel/container'
import { Card } from './demo-written'
import { NounCard } from './demo-noun'
import { FieldsetCard } from './demo-fieldset'
import { product } from './types'

// Experimento (2026-11-30): la card de daisyUI de tres maneras, para comparar. Cada demo vive
// en su carpeta; esta página las pone en una sección con su título. Lo que se ve al final
// (los textos y el botón) son hojas que ya existen: Label, Button, Display.
// Falta la figura: un <img> necesita src y alt, y Container solo pone etiqueta y clase.
// Todos los nombres son provisorios.

/** Cómo acomoda su Container el contenido de la página: las cards en fila, para compararlas. */
const content = 'flex flex-row flex-wrap items-start gap-4 p-2 flex-1 border border-red-500'

/** El aspecto de una sección: el título (el label del Panel) arriba y la card debajo. */
const section = 'flex flex-col items-start gap-2 p-3 border border-amber-500'

class Written extends Widget {
  constructor(port: Port = {}) {
    super(new Panel('1 · Escrita: todo en la receta', section, port), [{ child: Card, port: {} }], port)
  }
}

class FromNoun extends Widget {
  constructor(port: Port = {}) {
    super(new Panel(`2 · Desde el sustantivo '${product.name}'`, section, port), [
      { child: NounCard, port: { input: product } },
    ], port)
  }
}

class WithFieldset extends Widget {
  constructor(port: Port = {}) {
    super(new Panel(`3 · Con Fieldset, el mismo '${product.name}'`, section, port), [
      { child: FieldsetCard, port: { input: product } },
    ], port)
  }
}

/** El contenido de la página /card. */
export class CardDemo extends Widget {
  constructor(port: Port = {}) {
    super(new Container('div', content), [
      { child: Written, port: {} },
      { child: FromNoun, port: {} },
      { child: WithFieldset, port: {} },
    ], port)
  }
}
